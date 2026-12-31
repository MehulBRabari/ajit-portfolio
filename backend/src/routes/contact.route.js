import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { sendMessage } from "../controllers/contact.controller.js";
import { validateContact } from "../middleware/validateContact.js";

const router = Router();

// Max 5 messages per IP every 15 minutes — stops spam floods.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many messages. Please try again in a few minutes." },
});

router.post("/contact", contactLimiter, validateContact, sendMessage);

export default router;
