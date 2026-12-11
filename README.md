# Sneha Pandey — Portfolio

A two-page static site (intro screen + portfolio) in the "Obsidian & Violet" design.
No build step, no server needed.

## Open it locally
Double-click **`index.html`**. Click (or press Enter/Space) to enter the portfolio.
You need an internet connection: Tailwind CSS and the Google Fonts load from their CDNs.

## Folder map
```
index.html        intro screen         home.html     main portfolio
css/styles.css    glows, focus rings, animations
js/tailwind-config.js   colors + fonts   js/intro.js   intro → home   js/main.js   menu, active link, scroll reveal
assets/images     photo, favicon, share image   assets/icons   SVG icons   assets/resume   your PDF
```

## Edit text
Open `home.html` in any editor (VS Code is fine) and search for the words you want to change.
Sections are marked with comments: `<!-- Hero -->`, `<!-- About -->`, `<!-- Projects -->`, etc.
The name and role on the intro screen are in `index.html`.

## Add a project
1. In `home.html`, find a small project card (search for `Sales Data Analysis`).
2. Copy the whole `<article> ... </article>` block and paste it right after the last card.
3. Change the category, title, description and tags. With 3 or more small cards, change the grid
   `md:grid-cols-2` on the projects grid to `md:grid-cols-3` and the featured card's `md:col-span-2` to `md:col-span-3`.
4. Add a link button: put this inside the card's text area:
   `<a href="https://github.com/you/repo" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-accent-soft/30 px-5 py-2.5 text-sm font-medium text-on-surface hover:bg-accent hover:text-ground transition-colors">View on GitHub <span aria-hidden="true">→</span></a>`
   (The featured SakshamAI card has a comment showing where its button goes.)

## Swap the photo or resume
- Photo: replace `assets/images/sneha-pandey.webp` with a square image (800×800 or larger) using the same name.
- Resume: replace `assets/resume/Sneha_Pandey_Resume.pdf` with your new PDF using the same name.

## Host it for free
- **GitHub Pages:** upload the folder contents to a repo → Settings → Pages → Deploy from branch `main` / root.
  (Rename nothing: `index.html` is the entry point.)
- **Netlify:** drag the whole folder onto app.netlify.com/drop.
- **Vercel:** import the repo, framework "Other", no build command.

After hosting, make the share image work on LinkedIn/WhatsApp by changing `assets/images/og-image.jpg`
in the `og:image` tag of both HTML files to the full address, e.g. `https://your-site.com/assets/images/og-image.jpg`.
