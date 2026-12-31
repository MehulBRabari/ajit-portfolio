/** PROFILE: personal details. Every page reads from this file. */
export const profile = {
  name: "Ajit Kumar Yadav",
  firstName: "Ajit",
  initials: "AY",
  title: "Data Analyst & AI/ML Trainer",
  stackLine: "Python · SQL · Power BI · Machine Learning",
  location: "Ahmedabad, Gujarat, India",
  email: "ajitkumaryadav3012@gmail.com",
  phone: "+91 9608563411",

  // Green pill in the hero. Set to "" to hide it.
  availability: "Open to Data Science, AI & Analytics roles",

  intro:
    "I turn raw data into clear reports, dashboards and predictions, and I train students to do the same. I work with Python, SQL, Excel, Power BI and Machine Learning, with a growing focus on Generative AI.",

  // First full role after the internship (YYYY-MM). Experience is computed from it.
  careerStart: "2025-04",

  resume: {
    url: "/Ajit-Kumar-Yadav-Resume.pdf",
    fileName: "Ajit_Kumar_Yadav_Resume.pdf",
  },

  // Files in public/images/. Set both to "" to show the chart and initials instead.
  photo: "/images/ajit-portrait.webp",
  avatar: "/images/ajit-avatar.webp",

  site: {
    // Set after deployment, e.g. "https://your-site.vercel.app" (no slash at the end).
    url: "",
    description:
      "Ajit Kumar Yadav, Data Analyst and AI/ML Trainer in Ahmedabad, India. Python, SQL, Excel, Power BI, Machine Learning and Generative AI.",
  },
};

export const socials = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ajitkumar-yadav-68159a368", icon: "bi-linkedin" },
  { label: "Email", url: `mailto:${profile.email}`, icon: "bi-envelope" },
];

/** Link to the contact form; pass a type to pre-select it, e.g. contactLink("training"). */
export const contactLink = (type) => `/contact${type ? `?type=${type}` : ""}#contact-form`;

export const navLinks = [
  { label: "Home", to: "/", icon: "bi-house" },
  { label: "About", to: "/about", icon: "bi-person" },
  { label: "Experience", to: "/experience", icon: "bi-briefcase" },
  { label: "Projects", to: "/projects", icon: "bi-grid" },
  { label: "Contact", to: "/contact", icon: "bi-envelope" },
];
