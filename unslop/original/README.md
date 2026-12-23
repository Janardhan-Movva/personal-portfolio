# Portfolio (draft)

A glassmorphism portfolio in plain HTML, CSS, and vanilla JavaScript. There's no build step.

## Edit content
All text, links, skills, experience, projects, and education live in **`js/content.js`**.
Search for `[ADD` to find every placeholder. Placeholders show in pink italics on the page until you replace them.
Links set to `"#"` show as disabled buttons until you add a real URL.

## Run
Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 5510
```

## Structure
```
index.html        page shell (sections, nav, modal)
css/style.css     theme tokens, glass, animations, responsive, reduced motion
js/content.js     window.PORTFOLIO, the only file you need to edit
js/main.js        renders content and runs all interactions
assets/           put your resume PDF and project images here
```
