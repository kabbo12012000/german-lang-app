# Deploy to GitHub Pages

The workflow `.github/workflows/pages.yml` publishes the repository root to GitHub Pages on every push to `main`. It uses only `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`. Before uploading, it runs these checks, and it stops the deploy if any of them fails:

- `node scripts/validate-days.js`
- `node scripts/check-content.js --require-all`
- `node scripts/test-practice.js`
- `node scripts/review-list.js --check`

## One-time setup

1. Create a GitHub repository and push this project to its `main` branch:
   ```
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish. If it doesn't start automatically, push a new commit to `main`.

## Public URL

`https://<user>.github.io/<repo>/`, where `<user>` is the GitHub account or organisation and `<repo>` is the repository name. The workflow run's summary also shows the exact URL. All paths in the app are relative, so it works under the `/<repo>/` sub-path.

## After each deploy

- Open the URL on a desktop browser and on a phone, and check that all 30 days appear in the sidebar.
- On the phone, use the browser menu's **Add to Home Screen** for a shortcut. There is no service worker, so this is a shortcut, not an offline app.
