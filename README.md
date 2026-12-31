# APPLOGICS public software shop

A multi-product, static shop for original APPLOGICS apps and upgrades. Free files download directly; paid products link to their real itch.io product pages for checkout and paid-file delivery.

> **Important:** the included TuxDeck `0.2.0-alpha.7` APK is debug/test-signed for evaluation. Do not describe it as a production-signed stable release. Set up production signing and distribute a production-signed upgrade path before announcing a stable public release.

## What is included

- A data-driven product catalogue with search, category and price filters, and sorting.
- Separate browser-demo, free-download and paid-purchase actions. A paid product shows a Buy button only when its real `storeUrl` is supplied.
- TuxDeck's generic evaluation APK, release notes, installation instructions, and SHA-256 checksum.
- DiabetesGuide's self-contained web demo under `diabetesguide/`, plus its tester guide under `diabetesguide-updates/`. The demo uses browser-local sample data and is explicitly marked as requiring native-language and clinical review.
- LifePilot's production-built Beta under `lifepilot/`, plus its release and testing guide under `lifepilot-updates/`. Accounts and workspace sync use the configured LifePilot backend; external bookings, cancellations, live payments and service connections remain clearly labelled previews.
- Unified Launcher Phase 4 under `unified-launcher/`, with a free Windows 11 ZIP under `downloads/`, real product screenshots, setup notes and SHA-256 checksum. The package includes the standalone GUI, source, tests and documentation; WSL2 is optional and needed only for Linux apps.
- No personal maps, Android source, tester-specific bundles, personal launcher records, location information, analytics, payment collection, or credentials.

## Add an app or upgrade

1. Add its public screenshots and generic free download package, if applicable, under `assets/` or `downloads/`.
2. Add a product object to `assets/apps.json`. Copy an existing free entry and replace its values. Use a unique `id`; set `availability` to `free` or `paid`.
3. For a browser demo, provide `demoUrl` and an optional `actionLabel`. For a downloadable free product, provide `downloadUrl`. For a paid product, set `storeUrl` to its **real itch.io product URL** and use `priceLabel` such as `$9.99 USD`. Never invent a checkout link.
4. Provide a real `detailsUrl` with installation or tester instructions and release information. Add a new release page when needed.
5. Test search, filters, the product image, and its demo, download or purchase button before publishing.

The browser reads the product list at runtime, so adding a product does not require a framework or database. GitHub Pages hosts the catalogue only; itch.io handles paid checkout and customer file delivery.

## Upload with GitHub Pages

1. Sign in to GitHub as `applogics169-del` and use the public `applogics-shop` repository. Do not upload private source, credentials, personal maps, location details, personal launcher records, or tester-specific bundles.
2. Upload the **contents** of this folder to the repository root: `index.html`, `updates/`, `diabetesguide/`, `diabetesguide-updates/`, `lifepilot/`, `lifepilot-updates/`, `unified-launcher/`, `assets/`, `src/`, `downloads/`, `.nojekyll`, and this README. `package.json` may be included for local previewing, but GitHub Pages does not need Node or a build command.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. Wait for GitHub's Pages deployment to finish, then open the address GitHub displays. For the public `applogics-shop` repository, the expected project address is `https://applogics169-del.github.io/applogics-shop/`; verify the actual address in repository settings rather than assuming deployment succeeded.
5. Test the catalogue, search, filters, product release pages, mobile menu, and free downloads. Compare each downloaded file's SHA-256 with the value shown on its release page.

## Local preview

With Node.js installed:

```sh
npm install
npm run dev
```

The development script accepts Vite's normal `--port` and `--host` arguments. Stop the temporary server after testing. `npm run build` verifies the Vite entry point, but the complete GitHub Pages deployment uses the repository root so every product folder and download remains available.

## Release updates

Replace the relevant download under `downloads/`, update its product metadata and release page with the new version and SHA-256, and add concise release notes. Keep download paths relative so they work under the repository's `/applogics-shop/` path. Do not add an update checker or Internet permission to TuxDeck.
