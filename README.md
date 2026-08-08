# Abhishek Mali Portfolio

Premium one-page React portfolio built with Vite, Tailwind CSS, Framer Motion, and reusable data-driven sections.

## Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- React Icons

## Local development

```bash
npm install
npm run dev
```

## Environment variables

Create a `.env` file in the project root and add:

```bash
VITE_FORMSPREE_FORM_ID=your_form_id_here
```

If this value is omitted, the contact form keeps its UI behavior but will return a friendly configuration error instead of submitting.

## Production build

```bash
npm run build
```

The production output is generated in `dist/`.

## Netlify deployment

1. Push the project to GitHub.
2. Import the repository into Netlify.
3. Set the build command to `npm run build`.
4. Set the publish directory to `dist`.
5. Configure `VITE_FORMSPREE_FORM_ID` in Netlify environment variables if you want the contact form to submit.
6. Deploy the site.

## Notes

- The site is a single-page app, so no additional SPA redirect setup is required.
- Replace `public/Abhishek_Mali_Resume.pdf` with the final resume file when ready.
