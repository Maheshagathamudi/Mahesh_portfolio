// ─── Portfolio Data ───────────────────────────────────────
// Single source of truth for all content. Update here and
// every section reflects the change automatically.

export const profile = {
  name: "Agathamudi Mahesh",
  initials: "AM",
  role: "Entry-level Software Developer",
  tagline: "Open to entry-level roles",
  bio: "2025 Computer Science graduate interested in Python development, software engineering, and applied AI.",
  description: "My portfolio focuses on Python APIs, database-backed applications, full-stack dashboards and data analysis. I am currently learning how to build practical applications with LLM APIs.",
  email: "maheshagathamudi@gmail.com",
  location: "India",
  github: "https://github.com/Maheshagathamudi",
  linkedin: "https://www.linkedin.com/in/maheshagathamudi/",
  instagram: "https://www.instagram.com/maheshagathamudhi/",
  resumeUrl: "/Mahesh_Resume.pdf", // Place your resume PDF inside the public folder as Mahesh_Resume.pdf
  web3formsKey: "4deb6015-18db-47fd-b159-4647557fdcbd", // Get a free key from https://web3forms.com/
};

export const projects = [
  {
    id: 1,
    title: "Smart Support Ticket Management System",
    description:
      "Role-based customer support desk with ticket assignment, conversations, admin reports, JWT authentication, and background SLA jobs in Docker Compose.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery"],
    category: "web",
    github: "https://github.com/Maheshagathamudi/smart-support-ticket-management-system",
    live: "https://smart-support-ticket-management-system.onrender.com",
    image: "/projects/support-ticket-system.svg",
  },
  {
    id: 8,
    title: "Real-Time Fraud Detection Engine",
    description:
      "A transaction risk API with explainable rules, idempotency, an optional ML scoring path, and a monitoring dashboard. Uses synthetic data, not real payment records.",
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "Redis"],
    category: "ai",
    github: "https://github.com/Maheshagathamudi/fraud-detection-project",
    live: "https://mahesh-fraud-engine-dashboard.onrender.com",
    image: "/projects/fraud-detection.svg",
  },
  {
    id: 2,
    title: "ExpenseIQ — Personal Finance Dashboard",
    description:
      "Track transactions and budgets, visualize spending, and import CSV files or receipt images with OCR using a MERN-stack application.",
    tags: ["React", "Node.js", "Express", "MongoDB", "OCR"],
    category: "web",
    github: "https://github.com/Maheshagathamudi/ExpenseIQ",
    live: "https://expense-iq-green.vercel.app",
    image: "/projects/expenseiq.png",
  },
  {
    id: 4,
    title: "Market Sentiment vs Trader Behavior",
    description:
      "Exploratory analysis of historical trading records and the Fear-Greed Index using Python notebooks, data cleaning, and visualizations.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    category: "data-science",
    github: "https://github.com/Maheshagathamudi/Market-Sentiment-vs-Trader-Behavior",
    live: "",
    image: "/projects/sentiment.png",
  },
];

export const stats = [
  { value: "2025", label: "CSE Graduate" },
  { value: String(projects.length), label: "Featured Projects" },
  { value: "Python", label: "Development Focus" },
];
