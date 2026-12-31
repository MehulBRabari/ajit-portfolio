/**
 * PROJECTS: add one by appending an object.
 * image: "/images/projects/name.webp", or null for an automatic cover.
 * links: use null to hide a button.
 */
export const projects = [
  {
    slug: "ecommerce-sales-customer-analytics",
    title: "E-Commerce Sales & Customer Analytics",
    tagline: "Sales, profitability and customer behaviour",
    category: "Data Analytics",
    summary:
      "Analysis of online store data to evaluate sales performance, product profitability and customer purchasing behaviour.",
    description: [
      "This project analyses online store data to evaluate sales performance, product profitability and customer purchasing behaviour.",
      "It uses Excel, SQL and Power BI to identify trends, top-selling products and high-value customers, helping a business understand customer preferences and improve its marketing strategy.",
    ],
    highlights: [
      "Evaluates sales performance and product profitability.",
      "Identifies trends, top-selling products and high-value customers.",
      "Studies customer purchasing behaviour and preferences.",
      "Supports better marketing strategies and customer satisfaction.",
    ],
    tech: ["Excel", "SQL", "Power BI"],
    image: null,
    links: { live: null, github: null },
    accent: "#2dd4bf",
  },
  {
    slug: "ipl-win-predictor",
    title: "IPL Win Predictor",
    tagline: "Match outcome prediction",
    category: "Machine Learning",
    summary:
      "A FastAPI-based machine learning app that estimates a team's chances of winning from in-game variables.",
    description: [
      "IPL Win Predictor is a FastAPI-based machine learning app that predicts match outcomes from in-game variables.",
      "Historical IPL match data was collected and analysed with Python and Pandas, then used to train classification models. The project covers data preprocessing, model evaluation and deployment.",
    ],
    highlights: [
      "Estimates a team's chances of winning during a match.",
      "Applies classification algorithms to historical IPL data.",
      "Collects, cleans and analyses match data with Python and Pandas.",
      "Evaluates model performance with appropriate metrics.",
      "Serves predictions through a FastAPI app.",
    ],
    tech: ["Python", "NumPy", "Pandas", "Machine Learning", "FastAPI"],
    image: null,
    links: { live: null, github: null },
    accent: "#60a5fa",
  },
];

export const projectCategories = ["All", ...new Set(projects.map((p) => p.category))];
export const getProject = (slug) => projects.find((p) => p.slug === slug);
