# Jitendra Reddy Tamma — Portfolio

A responsive, dark-themed React portfolio designed for both technical recruiters and academic/research audiences.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Before publishing — important content checklist

The site intentionally avoids inventing personal details, credentials, project results or publications. Update `src/main.jsx`:

1. `profile.email`, `profile.github`, `profile.linkedin`
2. `profile.education` and `profile.educationDetail`
3. Confirm the wording of the introduction and technical skills.
4. Update each project with its actual implementation status, dataset, model, features, screenshots, results and repository URL.
5. Add verified internships and certifications in the Experience & Learning section.
6. Add a real resume PDF at `public/resume.pdf` and a visible download link if desired.
7. Add publications only when there is a real paper, preprint, poster or report to link.

## Deployment

Recommended: push this folder to a GitHub repository and import it into Vercel. The default Vite build command is `npm run build`; output directory is `dist`.

## Notes

- React + Vite
- Framer Motion for subtle reveal animations
- Lucide React icons
- Responsive CSS; no backend required for the initial portfolio
- Google Fonts are loaded remotely; replace with locally hosted fonts if you need a fully self-hosted site
