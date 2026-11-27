# Deploy to GitHub Pages

1. Push the project to a GitHub repository with the default branch named `main`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push a commit to `main` to start the Pages workflow. Open the repository's **Actions** tab and wait for the deployment workflow to finish successfully.
5. The public site URL follows this format: `https://<user>.github.io/<repo>/`, where `<user>` is the GitHub account or organization and `<repo>` is the repository name.
6. Open that URL on a phone. Use the browser menu's **Add to Home Screen** option if you want a home-screen shortcut. The project does not yet include a PWA manifest or service worker.

The workflow publishes the repository root on every push to `main`. Relative paths should be used for future app assets and data so they resolve beneath both the local root and the GitHub Pages repository subpath.
