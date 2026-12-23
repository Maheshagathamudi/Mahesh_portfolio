# Agathamudi Mahesh — Software Developer Portfolio

A personal portfolio for a 2025 Computer Science graduate pursuing entry-level software development, Python development, and applied AI roles. Built with Astro, TypeScript, and CSS.

**Portfolio:** [mahesh-portfolio-beta-seven.vercel.app](https://mahesh-portfolio-beta-seven.vercel.app)

## Featured projects

| Project | Technical focus |
| --- | --- |
| [Support Ticket Management System](https://github.com/Maheshagathamudi/smart-support-ticket-management-system) | Python, FastAPI, PostgreSQL, JWT, Celery, Redis |
| [Real-Time Fraud Detection Engine](https://github.com/Maheshagathamudi/fraud-detection-project) | Python, risk rules, optional ML, React, persistence; synthetic data only |
| [ExpenseIQ](https://github.com/Maheshagathamudi/ExpenseIQ) | React, Express, MongoDB, CSV import and spending summaries |
| [Market Sentiment vs Trader Behavior](https://github.com/Maheshagathamudi/Market-Sentiment-vs-Trader-Behavior) | Python, Pandas, Seaborn, Jupyter |

More work is available on [GitHub](https://github.com/Maheshagathamudi). See each repository for setup instructions and project-specific limitations.

## Portfolio features

- Responsive project grid with accessible source and demo links.
- Technology tags drawn from the showcased projects.
- Dark/light theme and downloadable resume.
- Contact form and professional contact links.

## Local development

Use a supported Node.js LTS version and npm.

```bash
git clone https://github.com/Maheshagathamudi/Mahesh_portfolio.git
cd Mahesh_portfolio
npm ci
npm run dev
```

Open http://localhost:4321.

Build and preview:

```bash
npm run build
npm run preview
```

The static build is generated in `dist/`. Vercel can detect Astro automatically; a Render static site configuration is also included. Project demos may be unavailable or slow to wake; the GitHub repositories remain the source of implementation details.

## Updating content

- `src/data/portfolio.ts` — profile, featured projects, project links.
- `src/components/TechStack.astro` — technology list.
- `public/Mahesh_Resume.pdf` — resume.
- `public/projects/` — project artwork.

## Contact

[LinkedIn](https://www.linkedin.com/in/maheshagathamudi/) · [GitHub](https://github.com/Maheshagathamudi)
