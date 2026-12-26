# Yogesh Garad: portfolio

My portfolio site, built with Angular 22: standalone components, Signals, RxJS and typed reactive forms. It is built to static HTML and needs no server.

Live site: https://yogeshgarad.github.io/

## Run it

You need Node.js 24.15 or later.

```
npm install
npm start
```

Open http://localhost:4200/. The page refreshes when you save a file.

## Update the content

All the text is in `src/content`. You do not need to change any Angular code.

| To change                                                  | Edit              |
| ---------------------------------------------------------- | ----------------- |
| Name, title, pitch, About text, key numbers, contact links | `profile.json`    |
| Projects                                                   | `projects.json`   |
| Skills                                                     | `skills.json`     |
| Jobs                                                       | `experience.json` |
| Education                                                  | `education.json`  |

Items appear on the page in the same order as in the file.

### Add a project

Copy this block into `projects.json`, change the text, and put a comma between it and the next block.

```json
{
  "name": "Project name",
  "domain": "Banking and FinTech",
  "summary": "One sentence on what the product is.",
  "role": "What I was responsible for.",
  "work": ["First thing I built.", "Second thing I built."],
  "outcome": "What changed because of it.",
  "tech": ["Angular", "TypeScript"],
  "link": "https://example.com"
}
```

`outcome` and `link` are optional. Delete the line if you don't need it.

### Replace the resume

Replace the PDF in `public/resume` and keep the same file name. This repository is public, and Git keeps old versions, so **use a copy without a phone number**. The tests check the JSON files for phone numbers, but they cannot read the PDF.

### Change the preview image

`public/social-card.png` is the picture shown when the link is shared. If your name or title changes, edit `design/social-card.html`, open it in a browser, and save a 1200 x 630 screenshot over the PNG.

## Check before publishing

```
npm test -- --watch=false
npm run build
```

The build stops if a content file is missing a required field. The tests catch empty text, broken links, repeated names and phone numbers.

## Publish

Push to `main`. GitHub Actions runs the tests, builds the site and publishes it. If a test or the build fails, the live site stays as it was. You can follow each run on the repository's Actions tab.

You can also edit a content file on the GitHub website. Committing it to `main` publishes it the same way.

## Where things are

| Path                           | What it is                                               |
| ------------------------------ | -------------------------------------------------------- |
| `src/content`                  | The text of the site, and its types in `content.ts`      |
| `src/app/sections`             | One component for each section of the page               |
| `src/app/auth-demo`            | The schema-driven form in the intro                      |
| `src/app/seo.ts`               | Title, description and link preview, added at build time |
| `.github/workflows/deploy.yml` | Tests and publishes the site                             |
| `src/styles.scss`              | Colours for light and dark mode, and shared styles       |
