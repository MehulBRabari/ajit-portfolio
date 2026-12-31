import { Contact } from "../models/contact.model.js";
import { isDbReady } from "../config/db.js";
import { env } from "../config/env.js";
import { sendEmail } from "../services/mailer.js";
import { ownerNotification, visitorAutoReply } from "../services/emailTemplates.js";

/**
 * POST /api/contact
 * 1. Save the message (if MongoDB is connected) so nothing is ever lost.
 * 2. Email it to you.
 * 3. Succeed if at least one of the two worked.
 */
export const sendMessage = async (req, res) => {
  const data = req.contact;
  let doc = null;

  // 1. Store
  if (isDbReady()) {
    try {
      doc = await Contact.create({
        ...data,
        ip: req.ip,
        userAgent: String(req.get("user-agent") || "").slice(0, 300),
      });
    } catch (err) {
      console.error("DB save failed:", err.message);
    }
  }

  // 2. Notify owner
  let emailed = false;
  try {
    const mail = ownerNotification(data);
    await sendEmail({ to: env.receiverEmails, replyTo: data.email, ...mail });
    emailed = true;
  } catch (err) {
    console.error("Email send failed:", err.message);
    if (doc) await Contact.updateOne({ _id: doc._id }, { emailStatus: "failed", emailError: err.message.slice(0, 500) });
  }

  if (emailed && doc) await Contact.updateOne({ _id: doc._id }, { emailStatus: "sent" });

  // 3. Optional auto-reply to the visitor (never blocks the response)
  if (emailed && env.autoReply) {
    sendEmail({ to: [data.email], replyTo: env.receiverEmails[0], ...visitorAutoReply(data, env.ownerName) }).catch((err) =>
      console.error("Auto-reply failed:", err.message),
    );
  }

  if (!emailed && !doc) {
    return res.status(502).json({
      success: false,
      message: "Sorry, your message could not be delivered right now. Please email me directly.",
    });
  }

  return res.status(201).json({
    success: true,
    message: "Thanks! Your message has been sent.",
  });
};
