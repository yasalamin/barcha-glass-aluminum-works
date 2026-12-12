# Barcha Glass & Aluminum Works

A Vite + React single page website for Barcha Glass & Aluminum Works in Gilgit-Baltistan.

## Run locally

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

The repository includes [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

1. Push the project to a GitHub repository on the `main` branch.
2. Open **Settings → Pages** in that repository.
3. Set **Source** to **GitHub Actions**.
4. Push another commit, or run **Deploy to GitHub Pages** from the Actions tab.

The Vite build uses relative asset paths, so it works for both a project site URL (`user.github.io/repository`) and a custom domain.

## Before publishing

- Confirm the repository is public or that the account plan supports Pages for private repositories.
- Confirm the Pages source is set to **GitHub Actions**, not a branch folder.
- If using `barchaglass.com`, configure the custom domain in GitHub Pages and keep the DNS record pointed to GitHub Pages.
- Replace the canonical and social metadata URLs in `index.html` if the final domain differs from `https://barchaglass.com/`.
