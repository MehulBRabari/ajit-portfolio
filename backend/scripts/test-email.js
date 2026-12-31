/**
 * Sends one test email using your .env settings.
 * Run:  npm run test:email
 */
import { env, checkEnv } from "../src/config/env.js";
import { sendEmail } from "../src/services/mailer.js";
import { ownerNotification } from "../src/services/emailTemplates.js";

checkEnv();
console.log(`Sending test email via ${env.emailProvider} to ${env.receiverEmails.join(", ")} …`);

try {
  const result = await sendEmail({
    to: env.receiverEmails,
    replyTo: env.receiverEmails[0],
    ...ownerNotification({
      name: "Test Sender",
      email: env.receiverEmails[0],
      subject: "Test email from portfolio backend",
      message: "If you can read this, your contact form email setup works. 🎉",
      inquiryType: "training",
    }),
  });
  console.log("✅ Sent!", result);
} catch (err) {
  console.error("❌ Failed:", err.message);
  process.exit(1);
}
