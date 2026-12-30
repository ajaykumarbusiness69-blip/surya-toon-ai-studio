# Surya Toon AI Studio

A mobile- and desktop-friendly, public static website starter for turning a horror story into a scene-by-scene storyboard with image prompts, video prompts, and Hindi voiceover lines.

## What works in this starter

- Responsive UI for phones and computers.
- Story-to-scenes splitting in the browser.
- Cinematic 3D cartoon horror image prompts for each scene.
- Motion/video prompts for each scene.
- Voiceover text per scene.
- Copy individual prompts or all prompts.
- Download the storyboard as a `.txt` file.
- Saves the current draft in the visitor's browser using localStorage.
- No account, backend, API key, or server required.

## Important limitation

This is a prompt/storyboard generator, **not yet an actual AI image or video generator**. It does not create MP4 files or call paid/free AI generation APIs. To add real generation later, connect a provider through a secure backend/serverless function. Never put a private API key in `app.js` or any browser-side file.

## Run locally

You can open `index.html` directly in a modern browser. For a local web server, from this folder run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish publicly for free

### Option A: GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a **public** repository, for example `surya-toon-ai-studio`.
3. Upload `index.html`, `styles.css`, `app.js`, and this README to the repository root.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
6. Wait for the published URL shown in the Pages section.

GitHub Pages supports static HTML/CSS/JS hosting from a repository. See https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

### Option B: Cloudflare Pages or another static host

Create a static site project and upload this folder (or connect the GitHub repository). No build command is needed; the output/root directory is the project root.

## Public launch checklist

- Test on Android and desktop browsers.
- Add a privacy notice before adding analytics, accounts, uploads, or cloud storage.
- Add server-side rate limits and abuse protection before exposing any AI API endpoint publicly.
- Confirm each AI provider's free-tier availability, quotas, regional availability, and commercial-use terms before launch.
- Do not promise unlimited free AI video generation; generation providers can impose quotas or charge fees.

## Files

- `index.html` — page structure and controls.
- `styles.css` — responsive dark cinematic UI.
- `app.js` — browser-side storyboard and prompt generation.
- `legacy/cinematic_horror_generator.py` — original Python starter code supplied by the project owner.
