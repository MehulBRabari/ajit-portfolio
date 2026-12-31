import { INQUIRY_TYPES } from "../models/contact.model.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v) => (typeof v === "string" ? v.trim() : "");
// Single-line fields (used in the email subject) must not contain line breaks.
const line = (v) => str(v).replace(/[\r\n\t]+/g, " ");

/**
 * Validates and normalises the contact payload.
 * On success, puts the clean data on req.contact.
 */
export const validateContact = (req, res, next) => {
  const body = req.body || {};

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (str(body.company)) {
    return res.status(200).json({ success: true, message: "Message sent." });
  }

  const data = {
    name: line(body.name),
    email: line(body.email).toLowerCase(),
    subject: line(body.subject),
    message: str(body.message),
    inquiryType: INQUIRY_TYPES.includes(body.inquiryType) ? body.inquiryType : "other",
  };

  const errors = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = "Name must be 2–80 characters.";
  if (!EMAIL_RE.test(data.email) || data.email.length > 120) errors.email = "Please provide a valid email address.";
  if (data.subject.length < 3 || data.subject.length > 120) errors.subject = "Subject must be 3–120 characters.";
  if (data.message.length < 20 || data.message.length > 2000) errors.message = "Message must be 20–2000 characters.";

  if (Object.keys(errors).length) {
    return res.status(400).json({
      success: false,
      message: Object.values(errors)[0],
      errors,
    });
  }

  req.contact = data;
  next();
};
