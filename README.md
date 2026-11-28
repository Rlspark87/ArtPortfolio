# Form & Found Studio portfolio

A responsive multi-page portfolio starter for GitHub Pages, built with plain HTML, CSS and JavaScript.

## Pages
- `index.html`: home page
- `gallery.html`: filterable artwork gallery
- `projects.html`: collections and case studies
- `about.html`: artist introduction and contact

## Personalize before launch
- **Form & Found Studio** is a provisional working name. Check name, trademark and domain availability before using it commercially.
- Replace sample copy with your own story and project details.
- Replace `hello@example.com` in `about.html` with a public contact email or remove the link.
- Replace the sample art tiles with your own photographs.
- Update or remove the Arkansas footer line if desired.

## Add artwork
Put images in `assets/images/`, then replace a placeholder `<div class="art ...">...</div>` with:
```html
<img class="portfolio-image" src="assets/images/my-artwork.jpg" alt="Description of the artwork">
```
Add this CSS rule to `assets/css/style.css`:
```css
.portfolio-image { display:block; width:100%; height:320px; object-fit:cover; }
```
Use `object-fit:contain` for full artwork reproductions where cropping would cut off the edges.

## Publish on GitHub Pages
1. Create a GitHub repository, e.g. `form-and-found-portfolio`.
2. Upload the **contents** of this folder to the repository root. Keep `index.html` at the root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
5. GitHub will display the published URL in the Pages section after deployment.

For a user-site URL (`https://YOUR-USERNAME.github.io/`), the repository must be named `YOUR-USERNAME.github.io`.

No build step or paid hosting is required. Google Fonts are loaded externally; remove the font links if you prefer system fonts only.
