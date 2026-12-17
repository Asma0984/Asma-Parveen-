# Asma Parveen | Portfolio

Personal portfolio website of **Asma Parveen**, a Bachelor of Arts graduate (IGNOU, First Division) with skills in Tally with GST, MS Office and digital marketing.

**Live site:** https://asma0984.github.io/Asma-Parveen-/

## About the project

A single-page portfolio built with plain HTML, CSS and JavaScript. No frameworks and no build step. It shows who I am, what I know, my projects and my blog, and gives visitors simple ways to contact me.

## Features

- Navy blue and green neon theme with **light and dark mode**
- **English and Hindi** language switch (remembers the visitor's choice)
- Animated 3D name, rotating 3D skill ring, scrolling skills ticker and scroll animations
- **About** section with key numbers and an education and training timeline
- **Skills explorer** with tabs: Accounting (Tally with GST), MS Office, Digital Marketing (including SEO and backlink building) and Design
- **Projects** section with cards for websites I have built
- **Blog** section that lists my latest posts from [Next Step to Future](https://nextsteptofuture06.blogspot.com/?m=1)
- **Contact buttons** for WhatsApp, Email, LinkedIn and Instagram. The phone number and email are not written in plain text on the page
- A small **AI helper** (a separate floating panel) that answers questions about me
- Footer site map, section dots, back-to-top button and a scroll progress bar
- Works on phones, tablets and computers, and respects "reduce motion" settings

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure and content |
| `style.css` | All colours, layout and animations |
| `script.js` | Language switch, skills, blog list, projects, AI helper and contact buttons |
| `blog.json` | List of blog posts shown in the Blog section |
| `sitemap.xml` | Sitemap for search engines |
| `robots.txt` | Tells search engines where the sitemap is |
| `README.md` | This file |

Keep all files in the same folder (the root of the repository).

## Run it on your computer

1. Download or clone this repository.
2. Open `index.html` in any browser.

The blog list reads `blog.json`, which some browsers block when a page is opened straight from a folder. In that case the page shows a built-in default list. It works normally on GitHub Pages.

## Publish on GitHub Pages

1. Open **Settings** → **Pages** in the repository.
2. Under **Branch**, choose `main` and the `/ (root)` folder, then **Save**.
3. After a few minutes the site is live at the link above.

## How to update it

**Add a new blog post:** open `blog.json` and add a new item at the top of `posts`:

```json
{
  "title": "Title of the post",
  "url": "https://nextsteptofuture06.blogspot.com/2026/12/post-name.html",
  "date": "2026-12-20"
}
```

**Add a new project:** in `script.js`, find the `PROJECTS` list and add another item with `title`, `host`, `url` and a short description in English (`en`) and Hindi (`hi`).

**Change a skill:** in `script.js`, edit the `SK` list.

**Change contact details:** the WhatsApp number and email are stored in encoded form in the `P` object in `script.js`. Replace the values with your own text converted to Base64.

**After a new live link:** update the link inside `sitemap.xml` and `robots.txt`.

## Links

- Blog: [Next Step to Future](https://nextsteptofuture06.blogspot.com/?m=1)
- LinkedIn: https://www.linkedin.com/in/asma-parveen-73a710453
- Instagram: https://www.instagram.com/nextstepto.future

## Credits

Fonts: Gelasio, Noto Serif Devanagari and Noto Nastaliq Urdu from Google Fonts. Icons and logo are drawn for this project.

&copy; 2026 Asma Parveen
