const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-05" → Date (first of month). null → now. */
export const parseYM = (ym) => {
  if (!ym) return new Date();
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1);
};

/** "2025-05" → "May 2025"; null → "Present" */
export const formatYM = (ym) => {
  if (!ym) return "Present";
  const d = parseYM(ym);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

/** Completed whole months between two "YYYY-MM" values (min 1). */
export const monthsBetween = (start, end) => {
  const a = parseYM(start);
  const b = parseYM(end);
  return Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()));
};

/** 17 → "1 yr 5 mos" */
export const formatDuration = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
};

/** Years of experience rounded down to the nearest half, e.g. 1.5 */
export const experienceYears = (start) => Math.floor((monthsBetween(start, null) / 12) * 2) / 2;
