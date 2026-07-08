# Amul Kool Rose 🌹

A premium, interactive web landing page for **Amul Kool Rose** featuring a high-performance smooth scroll-driven image sequence animation, rich aesthetics, responsive design, and dynamic dark mode support.

## 🚀 Features

- **Scroll-Driven Canvas Animation:** Seamlessly plays a 240-frame product animation synced precisely to your scroll position.
- **Frosted-Glass Navigation:** Premium navigation bar that transitions from fully transparent to a sleek frosted-glass effect as you scroll.
- **Nutritional Information Dashboard:** Interactive display of nutritional value with modern hover states.
- **Responsive Layout:** Optimized for all screen sizes, including desktop, tablet, and mobile.
- **Dark Mode Support:** Harmonious tailwind-curated color scheme that adapts to light/dark preferences.
- **SEO Optimized:** Semantic HTML tags, clear meta descriptions, and unique element IDs.

## 🛠️ Tech Stack

- **Structure:** HTML5 (Semantic)
- **Styling:** Tailwind CSS (via CDN) + Custom Vanilla CSS (`styles.css`)
- **Animation & Logic:** Vanilla JS (`main.js`) targeting HTML5 Canvas for performance.

## 📦 Local Development

To run this project locally, simply open the `index.html` file in any modern web browser, or use a local development server like **Live Server** (VS Code) or `npx serve`:

```bash
# Start a simple local server
npx serve
```

## ☁️ Vercel Deployment

This project is fully configured and optimized for a zero-configuration, instant deployment on **Vercel**.

### Configuration details (`vercel.json`)
The project contains a pre-configured `vercel.json` file designed to let Vercel host this static site without any build steps:
```json
{
  "version": 2,
  "buildCommand": null,
  "outputDirectory": ".",
  "framework": null
}
```

### Steps to deploy:
1. Go to the [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **New Project** and import your GitHub repository: `amul-kool-website`.
3. Under the **Build and Development Settings**, you do not need to change anything—Vercel will auto-detect the configuration.
4. Click **Deploy**.
