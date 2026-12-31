/**
 * SKILLS by category.
 * icon = devicon path (https://devicon.dev), bi = Bootstrap Icon,
 * invert = true for dark logos.
 */
export const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

export const skillGroups = [
  {
    title: "Programming & Databases",
    icon: "bi-code-slash",
    blurb: "Writing scripts and querying data.",
    skills: [
      { name: "Python", icon: "python/python-original" },
      { name: "Advanced Python", icon: "python/python-original" },
      { name: "MySQL", icon: "mysql/mysql-original" },
    ],
  },
  {
    title: "Analytics Tools",
    icon: "bi-bar-chart-line",
    blurb: "Reports, dashboards and data preparation.",
    skills: [
      { name: "Power BI", bi: "bi-bar-chart-fill" },
      { name: "MS Excel", bi: "bi-file-earmark-spreadsheet" },
      { name: "Power Query", bi: "bi-funnel" },
    ],
  },
  {
    title: "Python Libraries",
    icon: "bi-box-seam",
    blurb: "Analysis, visualization and modelling.",
    skills: [
      { name: "NumPy", icon: "numpy/numpy-original" },
      { name: "Pandas", icon: "pandas/pandas-original", invert: true },
      { name: "Matplotlib", icon: "matplotlib/matplotlib-original" },
      { name: "Seaborn", bi: "bi-graph-up" },
      { name: "Scikit-learn", icon: "scikitlearn/scikitlearn-original" },
      { name: "PyTorch", icon: "pytorch/pytorch-original" },
    ],
  },
  {
    title: "Backend & Tools",
    icon: "bi-tools",
    blurb: "APIs, version control and notebooks.",
    skills: [
      { name: "FastAPI", icon: "fastapi/fastapi-original" },
      { name: "Git", icon: "git/git-original" },
      { name: "Google Colab", bi: "bi-journal-code" },
      { name: "VS Code", icon: "vscode/vscode-original" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "bi-cpu",
    blurb: "From core machine learning to Generative AI.",
    featured: true,
    skills: [
      { name: "ML Fundamentals", bi: "bi-mortarboard" },
      { name: "Regression", bi: "bi-graph-up-arrow" },
      { name: "Classification", bi: "bi-diagram-2" },
      { name: "Feature Engineering", bi: "bi-sliders" },
      { name: "Model Evaluation", bi: "bi-clipboard-data" },
      { name: "Deep Learning", bi: "bi-layers" },
      { name: "LangChain", bi: "bi-link-45deg" },
      { name: "RAG", bi: "bi-search" },
      { name: "Generative AI", bi: "bi-stars" },
    ],
  },
];
