const escape = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const TYPE_LABEL = {
  job: "Job opportunity",
  training: "Training",
  collaboration: "Collaboration",
  other: "General",
};

export const typeLabel = (t) => TYPE_LABEL[t] || TYPE_LABEL.other;

/** Email that YOU receive when someone submits the form. */
export const ownerNotification = (c) => {
  const rows = [
    ["Name", c.name],
    ["Email", `<a href="mailto:${escape(c.email)}">${escape(c.email)}</a>`, true],
    ["Type", typeLabel(c.inquiryType)],
    ["Subject", c.subject],
  ];

  const html = `
  <div style="background:#f4f5f7;padding:24px;font-family:Segoe UI,Arial,sans-serif">
    <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb">
      <div style="background:#0b0d12;padding:20px 24px">
        <p style="margin:0;color:#2dd4bf;font-size:12px;letter-spacing:1px;text-transform:uppercase">Portfolio · ${escape(typeLabel(c.inquiryType))}</p>
        <h1 style="margin:6px 0 0;color:#fff;font-size:20px">New message from ${escape(c.name)}</h1>
      </div>
      <div style="padding:24px">
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          ${rows
            .map(
              ([k, v, raw]) =>
                `<tr><td style="padding:8px 0;color:#6b7280;width:110px;vertical-align:top">${k}</td><td style="padding:8px 0;color:#111827;font-weight:600">${raw ? v : escape(v)}</td></tr>`,
            )
            .join("")}
        </table>
        <div style="margin-top:16px;padding:16px;background:#f9fafb;border-left:4px solid #2dd4bf;border-radius:6px;color:#111827;font-size:14px;line-height:1.6;white-space:pre-wrap">${escape(c.message)}</div>
        <p style="margin:24px 0 0">
          <a href="mailto:${escape(c.email)}?subject=${encodeURIComponent("Re: " + c.subject)}" style="display:inline-block;background:#2dd4bf;color:#04211e;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:600;font-size:14px">Reply to ${escape(c.name)}</a>
        </p>
      </div>
      <p style="margin:0;padding:14px 24px;background:#f9fafb;color:#9ca3af;font-size:12px">Sent from the contact form on your portfolio website. Just hit “Reply” to answer.</p>
    </div>
  </div>`;

  const text = [
    `New ${typeLabel(c.inquiryType).toLowerCase()} message from your portfolio`,
    "",
    ...rows.map(([k, v, raw]) => `${k}: ${raw ? c.email : v}`),
    "",
    c.message,
  ].join("\n");

  return {
    subject: `[Portfolio · ${typeLabel(c.inquiryType)}] ${c.subject} — ${c.name}`,
    html,
    text,
  };
};

/** Optional confirmation sent to the visitor (needs a verified sender/domain). */
export const visitorAutoReply = (c, ownerName) => ({
  subject: `Thanks for reaching out, ${c.name.split(" ")[0]}!`,
  html: `
  <div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;color:#111827;font-size:15px;line-height:1.6">
    <p>Hi ${escape(c.name.split(" ")[0])},</p>
    <p>Thanks for your message about “${escape(c.subject)}”. I've received it and will get back to you soon.</p>
    <p>Best regards,<br/>${escape(ownerName)}</p>
  </div>`,
  text: `Hi ${c.name.split(" ")[0]},\n\nThanks for your message about "${c.subject}". I've received it and will get back to you soon.\n\nBest regards,\n${ownerName}`,
});
