// ─── Portfolio Data ───────────────────────────────────────
// Single source of truth for all content. Update here and
// every section reflects the change automatically.

export const profile = {
  name: "Agathamudi Mahesh",
  initials: "AM",
  role: "Entry-level Software Developer",
  tagline: "Open to entry-level roles",
  bio: "2025 Computer Science graduate based in India. I work with Python, Java and JavaScript.",
  description: "I build APIs and web interfaces for everyday tasks, from tracking a support ticket to managing orders across restaurants.",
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
    "id": 8,
    "title": "Real-Time Fraud Detection Engine",
    "description": "A FastAPI service scores each payment and records the rules behind its decision. A React dashboard shows which transactions need review.",
    "tags": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Redis"
    ],
    "category": "backend",
    "github": "https://github.com/Maheshagathamudi/fraud-detection-project",
    "live": "https://mahesh-fraud-engine-dashboard.onrender.com",
    "image": "/projects/fraud-detection.svg"
  },
  {
    "id": 1,
    "title": "Support Ticket System",
    "description": "Customers open tickets, admins assign them and agents follow up. A background job checks overdue tickets and skips alerts it has already recorded.",
    "tags": [
      "FastAPI",
      "PostgreSQL",
      "Celery",
      "Redis"
    ],
    "category": "web",
    "github": "https://github.com/Maheshagathamudi/smart-support-ticket-management-system",
    "live": "https://smart-support-ticket-management-system.onrender.com",
    "image": "/projects/support-ticket-system.svg",
    "detailPath": "blob/main/app/tasks/sla.py",
    "detailLabel": "Alert logic"
  },
  {
    "id": 2,
    "title": "ExpenseIQ",
    "description": "Import a CSV and see how spending compares with each monthly budget. The dashboard flags categories that reach 80% of their limit.",
    "tags": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "category": "web",
    "github": "https://github.com/Maheshagathamudi/ExpenseIQ",
    "live": "https://expense-iq-green.vercel.app",
    "image": "/projects/expenseiq.png",
    "detailPath": "blob/main/examples/transactions.csv",
    "detailLabel": "Sample CSV"
  },
  {
    "id": 5,
    "title": "Multi-Restaurant Ordering",
    "description": "A React storefront connects to a Java API. Customers place orders, restaurants manage them and delivery staff update the status.",
    "tags": [
      "Java",
      "Spring Boot",
      "React",
      "MySQL"
    ],
    "category": "web",
    "github": "https://github.com/Maheshagathamudi/Multi-Restaurant-Management-System",
    "live": "",
    "image": "",
    "detailPath": "blob/main/online-food-multivendor-backend-master/src/main/java/com/onlinefood/controller/OrderController.java",
    "detailLabel": "Order API"
  },
  {
    "id": 4,
    "title": "Market Sentiment & Trading Activity",
    "description": "A Python notebook aligns trades with daily sentiment readings and compares activity, volume and outcomes. The saved charts are available without the original datasets.",
    "tags": [
      "Python",
      "Pandas",
      "Matplotlib",
      "Seaborn"
    ],
    "category": "data-science",
    "github": "https://github.com/Maheshagathamudi/Market-Sentiment-vs-Trader-Behavior",
    "live": "",
    "image": "/projects/sentiment.png",
    "detailPath": "blob/master/notebook_1.ipynb",
    "detailLabel": "Notebook"
  }
];
