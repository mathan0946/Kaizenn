# Kaizen website

The landing page for the Kaizen app: React + Vite, with [Motion](https://motion.dev) for animation,
[Lenis](https://lenis.darkroom.engineering) for smooth scrolling and three.js for the 3D muscle map
(the same anatomy model the app uses).

**Live:** https://kaizenn-ebon.vercel.app/

## Run

```bash
git clone https://github.com/mathan0946/Kaizenn.git
cd Kaizenn
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Sections

| Section | What happens |
|---|---|
| Intro | The Kaizen mark draws itself, the word rises, the curtain lifts |
| Hero | Mouse-tilted 3D phone with the Today screen, drawing ring, floating notification chips, scroll parallax |
| Marquee | Feature ticker that speeds up and reverses with scroll velocity |
| Manifesto | "Kaizen means continuous improvement…" lights up word by word as you scroll |
| Features | Sticky phone that swaps between six real app screens as each chapter scrolls past |
| Muscle map | The app's 3D anatomy model, pinned and spinning, muscles heating up one by one |
| Everything | Bento grid of every feature with a red spotlight that follows the cursor |
| Stats, Science, Privacy | Counters, the formulas behind the numbers, and the "data never leaves your phone" promise |
| Download | APK button and GitHub link |

Animations respect the system "reduce motion" setting.

## The APK button

Open `src/config.ts`:

```ts
export const APK_URL: string | null = null;
```

While it's `null`, the download buttons show **Soon** and a "coming soon" message. When the
Android build exists, put it at `public/downloads/kaizen.apk` and set
`APK_URL = '/downloads/kaizen.apk'`. The buttons then download it directly.

## Deploy

`npm run build` outputs a static site in `dist/`. It works on any static host, such as Vercel,
Netlify, Cloudflare Pages or GitHub Pages.
