# filimon-portfolio

Personal portfolio for Filimon Kifle, full stack developer. Live at [filimonportfolio.netlify.app](https://filimonportfolio.netlify.app/).

Built with React, TypeScript, Vite and Tailwind CSS, hosted on Netlify. The contact form uses Netlify Forms.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`.

## Editing content

All text, projects, experience and links live in `src/content.ts`. Change them there; the components only handle layout.

## Deploying

Netlify reads `netlify.toml` (build `npm run build`, publish `dist`, Node 20). For the contact form to collect messages, form detection has to be on in the Netlify site settings (Forms > Enable form detection). Submissions show up under Forms in the Netlify dashboard, where you can also turn on email notifications.
