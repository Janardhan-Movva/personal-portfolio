# Janardhan Movva | Portfolio

My personal portfolio: AI Engineer and Python Full-Stack Developer, building production Gen AI systems and full-stack applications for regulated healthcare and financial services.

[LinkedIn](https://www.linkedin.com/in/janardhan-movva-ai) · [GitHub](https://github.com/Janardhan-Movva) · [Email](mailto:janardhanmovva.ai@gmail.com)

## About the site

Built with plain HTML, CSS, and vanilla JavaScript. There is no framework and no build step. Fonts load from Google Fonts, with system fonts as a fallback.

- **One content file:** everything on the page comes from `js/content.js`, and the panel beside the headline shows a live summary of it.
- **Light and dark themes:** the choice is remembered between visits.
- **Responsive:** works on desktop, tablet, and phone.
- **Accessible:** skip link, keyboard-friendly project dialogs, and reduced-motion support.
- **Contact form:** opens the visitor's email app with the message filled in, so no server is needed.

## Run locally

```bash
git clone https://github.com/Janardhan-Movva/personal-portfolio.git
cd personal-portfolio
python3 -m http.server 5510
```

Then open <http://localhost:5510>. You can also open `index.html` directly in a browser.

## Edit the content

Change the text in `js/content.js` and reload the page.

| Key | What it controls |
| --- | --- |
| `meta` | Page title and search description (also set in `index.html`) |
| `profile` | Name, headline, tagline, location, and links |
| `sections` | Section headings |
| `about` | Bio and an optional "Currently learning" list |
| `skills` | Skill groups |
| `experience` | Jobs, with bullets listed directly or grouped by project |
| `projects` | Project cards and their details; the first is the lead card |
| `education` | Degrees |
| `certifications` | Certifications |
| `contact` | Contact form heading and text |
| `footer` | Footer note |

To hide an optional field, such as `photo`, `availability`, `resume`, or a project's `image`, `live`, or `repo`, set it to `""`. To add a resume download, put the PDF in `assets/` and set both `resume` and `resumeLabel`.

## Structure

```
index.html        page shell: sections, navigation, project dialog
css/style.css     theme colors, layout, responsive rules
js/content.js     all site content
js/main.js        renders the content and handles interactions
assets/           images and resume PDF
```
