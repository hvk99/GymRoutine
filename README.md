# 🏋️ GymRoutine

A beautiful, mobile-friendly gym routine reference site hosted on **GitHub Pages**.

## Programs

| Program | Days/Week | Level |
|---|---|---|
| 💪 4-Day Upper / Lower Split | 4 | Intermediate |
| 🔥 Push Pull Legs (PPL) | 6 | Intermediate – Advanced |
| ⚡ Full Body 3×/Week | 3 | Beginner – Intermediate |
| 🏆 Classic Bro Split | 5 | All Levels |

## Project Structure

```
GymRoutine/
├── index.html        ← HTML shell (entry point)
├── LICENSE
├── README.md
├── css/
│   └── styles.css    ← All styles + mobile layout
└── js/
    ├── data.js       ← All routine & exercise data (edit this!)
    └── app.js        ← Rendering + navigation logic
```

## Customizing Your Routines

All programs, days, and exercises live in **`js/data.js`**.
Open that file and edit the `window.ROUTINES` array — no other file needs to change.

## Hosting on GitHub Pages

1. Create a new repository on GitHub (e.g. `GymRoutine`)
2. Push all files to the `main` branch
3. Go to your repo → **Settings → Pages**
4. Under *Source*, select **Deploy from a branch** → `main` → `/ (root)` → Save
5. Your site will be live at:
   ```
   https://<your-username>.github.io/GymRoutine/
   ```
   *(takes ~1–2 minutes the first time)*

## Local Preview

Just open `index.html` directly in your browser — no build step or server needed.

## License

[MIT](LICENSE) — see `[Your Name]` in the LICENSE file and replace it with your actual name.
