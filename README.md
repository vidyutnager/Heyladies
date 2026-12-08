# Hey Ladies

Homepage for Hey Ladies, a lingerie, nightwear, hair and cosmetics boutique in Maninagar, Ahmedabad. It is the front of a future store: navigation, search, bag and wishlist all work in the browser. Checkout is not live. Piece names and prices are samples.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

The static site is written to `out/`. `GITHUB_PAGES=true npm run build` is the GitHub Pages export: `basePath` and `assetPrefix` are `/Heyladies`, so assets resolve at [https://vidyutnager.github.io/Heyladies/](https://vidyutnager.github.io/Heyladies/). `.github/workflows/pages.yml` runs that build on every push to `main` and on manual dispatch, then deploys with GitHub Pages actions.

Publishing runs from GitHub Actions once this workflow is on `main`.

## What is real

Address, phone, hours, Instagram, Google rating, brands and the “since 2019” line follow the brief and the public listing notes in the project request. Delivery is described as PAN-India, which is how the boutique presents it. The in-store 10% note is taken from the boutique’s own Google description.

Bag, wishlist and the newsletter address stay in this browser only. Nothing is sent to a server. “Send list on WhatsApp” opens a prefilled message to +91 63588 14568.

## Photography

Editorial images are from Pexels, used under the Pexels licence. They are mood photographs, not pictures of the shop or of live stock. The wordmark is set in type (Great Vibes) with a simple line mark, rather than the low-resolution logo file.
