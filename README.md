# Build the Future — Week 2: Add Interactivity with JavaScript

Vortex Tech Internship Program 2026 · Web Development Track

## What I built

This project extends the Week 1 landing page with two interactive features, built in vanilla JavaScript:

1. **Validated contact form** — Name, Email, and Message fields are validated on submit.
   - Empty fields show an inline error message.
   - The email field is checked against a regex pattern (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) for valid format.
   - On successful validation, the form is cleared and a success message is shown — no page reload.
2. **Dark / light mode toggle** — A button in the header toggles a `dark-mode` class on `<body>`, switching the page's colour theme instantly. The chosen theme is saved in `localStorage` so it persists on reload, and falls back to the visitor's system preference on first visit.

All interactivity uses `addEventListener` — there are no inline `onclick` attributes anywhere in the HTML.

## Files

- `index.html` — page markup, including the contact form and theme toggle button
- `style.css` — styling, using CSS custom properties for light/dark theme variables
- `script.js` — all JavaScript: form validation logic and theme toggle logic
- `README.md` — this file

## How to run it

No build step or dependencies required.

1. Clone this repository.
2. Open `index.html` directly in your browser (double-click it, or use an extension like VS Code's "Live Server").
3. Try it out:
   - Submit the form empty → see validation errors.
   - Submit with an invalid email (e.g. `test@test`) → see the email error.
   - Fill in all fields correctly → see the success message and the form reset.
   - Click the theme toggle button in the header → the page switches between light and dark mode. Refresh the page to confirm your choice was remembered.

## Notes

- Built as a continuation of the Week 1 "Build the Future" landing page, focused on the contact section.
- Validation is client-side only, as specified in the task brief — no backend is wired up yet (that's Week 3+ territory, and it's already partially covered by the Project 2 messages API).
