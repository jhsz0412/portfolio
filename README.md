# James Harold Saez | Portfolio

A professional portfolio built to highlight my work as a Technical Consultant and Full-Stack Developer. This project showcases my experience, system development projects, technical skills, and the technologies I use to design and deliver business-focused digital solutions.

---

## About Me

I am James Harold Saez, a developer focused on building practical and scalable software for real-world business needs. My work spans frontend development, backend systems, business applications, reporting tools, and HR-related platforms.

I enjoy turning business requirements into efficient, user-friendly systems that solve operational challenges. My projects include inventory management, applicant tracking, ballot monitoring, and point-of-sale systems, all designed to improve workflow, visibility, and decision-making.

This portfolio is a representation of my work, technical capability, and continued growth as a software engineer.

---

## Portfolio Highlights

This portfolio includes:
- An overview of my professional background and education
- Project showcases with real-world systems I have developed
- Skills and technologies I actively use
- Contact information and links for professional networking
- A modern and responsive UI built using React and Tailwind

---

## Tech Stack Used in This Portfolio

This portfolio itself is built with:
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Lucide Icons
- ESLint

This combination allows for a clean, scalable, and modern frontend experience while keeping the project easy to maintain and extend.

---

## Professional Focus

My current work focuses on:
- Full-stack application development
- Business automation and workflow systems
- HRIS and operational management platforms
- Reporting and dashboard solutions
- User-friendly interfaces for business tools
- Integrating technology with real business processes

## Getting Started

Clone the repository:

```bash
git clone https://github.com/saezjhs-0412/pads-portfolio.git
cd pads-potfolio
npm install
npm run dev
```

Then open the local development server in your browser.

---

## Build for Production

```bash
npm run build
```

This project is set up for a Vite production build and TypeScript compilation.

Vercel serves the portfolio from the root. Use `npm run build -- --base /` and output directory `dist`. The default `npm run build` retains the `/portfolio/` base for GitHub Pages. Set `VITE_SITE_URL` to the public origin when using a custom domain so generated case studies contain absolute canonical and social image URLs. Vercel and the GitHub Pages workflow can infer their standard domains at build time.

## Project case studies

Add or edit entries in `src/data/projects.ts`. Each project has a stable slug, an industry from `projectIndustries`, a short card description, a technology list, and screenshots with titles, categories, and captions. Its shareable route is `/projects/<slug>/`, under the configured base path. The build generates an HTML entry for each slug with its own title and social metadata.

- Add new industries to `projectIndustries` before assigning them to a project. The filter shows industries that have projects.
- Add optional `caseStudy` fields only when the details can be verified. Architecture can describe layers in flow order, and business workflows can list their steps. Missing sections stay hidden.
- Use `visibility` for public, private, or confidential availability and `status` for in-development, completed, or archived work. Set `featured` where appropriate.
- Supply approved HTTPS links through `links`. Set `demoOnRequest` only when a demonstration is available by request. The button opens the existing contact section.
- Publish only cleared screenshots. Remove identifying records, client details, credentials, and other sensitive information before adding screenshots to `public/`. The same published images are used in cards, galleries, and social previews.

---

## Status

This portfolio is actively being developed and refined to better represent my work, experience, and technical capabilities.

---

## Contact

You can reach out for collaborations, freelance work, or software development opportunities.

- Portfolio: James Harold Saez
- Role: Technical Consultant | Full Stack Developer | Freelance Web Developer

---

## Summary

This project reflects my journey as a developer building impactful software for businesses and organizations. I focus on creating efficient, meaningful, and scalable digital solutions that bring real value to users and operations.

"Building practical systems that solve real business problems."
