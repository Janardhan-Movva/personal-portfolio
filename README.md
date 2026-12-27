# Portfolio (draft)

A portfolio in plain HTML, CSS, and vanilla JavaScript. There's no build step.

## Edit content
All text, links, skills, experience, projects, education, and certifications live in **`js/content.js`**.
Leave an optional field empty (`""` or `[]`) to hide it: availability, photo, resume, learning, project images and links.
Any text written as `[ADD ...]` shows with a dotted underline on the page until you replace it.
The panel beside the headline prints this same file, so it updates as you edit.
Links set to `"#"` show as disabled until you add a real URL.

## Run
Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 5510
```

## Structure
```
index.html        page shell (sections, nav, modal)
css/style.css     theme tokens, layout, responsive, reduced motion
js/content.js     window.PORTFOLIO, the only file you need to edit
js/main.js        renders content and runs all interactions
assets/           put your resume PDF and project images here
```
# personal-portfolio
