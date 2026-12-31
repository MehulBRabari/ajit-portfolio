import dotenv from "dotenv";

dotenv.config();

const list = (v, fallback = []) =>
  v ? v.split(",").map((s) => s.trim()).filter(Boolean) : fallback;

export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",

  // Comma-separated list of allowed frontend origins, or "*"
  // Add the live site URL to CORS_ORIGIN after deployment.
  corsOrigins: list(process.env.CORS_ORIGIN, [
    "http://localhost:5173",
    "http://localhost:4173",
  ]),

  // Optional — if not set, messages are only emailed (not stored)
  mongoUri: process.env.MONGODB_URI || "",
  mongoDbName: process.env.MONGO_DB_NAME || "portfolio",

  // Email
  emailProvider: (process.env.EMAIL_PROVIDER || "resend").toLowerCase(), // "resend" | "brevo"
  resendApiKey: process.env.RESEND_API_KEY || "",
  brevoApiKey: process.env.BREVO_API_KEY || "",
  emailFrom: process.env.EMAIL_FROM || "Portfolio Contact <onboarding@resend.dev>",
  receiverEmails: list(process.env.RECEIVER_EMAIL, ["ajitkumaryadav3012@gmail.com"]),
  autoReply: process.env.AUTO_REPLY === "true",
  ownerName: process.env.OWNER_NAME || "Ajit Kumar Yadav",
};

/** Logs configuration problems at startup instead of failing silently later. */
export const checkEnv = () => {
  const warnings = [];
  if (env.emailProvider === "resend" && !env.resendApiKey) warnings.push("RESEND_API_KEY is missing — emails will not be sent.");
  if (env.emailProvider === "brevo" && !env.brevoApiKey) warnings.push("BREVO_API_KEY is missing — emails will not be sent.");
  if (!["resend", "brevo"].includes(env.emailProvider)) warnings.push(`EMAIL_PROVIDER "${env.emailProvider}" is not supported (use resend or brevo).`);
  if (!env.mongoUri) warnings.push("MONGODB_URI not set — messages will be emailed but not stored.");
  warnings.forEach((w) => console.warn(`⚠️  ${w}`));
};
