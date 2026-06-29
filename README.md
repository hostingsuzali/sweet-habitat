# Sweet Habitat

Landing page for Sweet Habitat — isolation thermique, rénovation et aménagement intérieur en Suisse romande.

## Structure

```
index.html      Markup
css/style.css   Styles
js/main.js      Page navigation, scroll effects, form handling
netlify.toml    Netlify build/deploy config
```

## Deploy

Static site, no build step required.

- **Netlify**: connect this repo in the Netlify dashboard (New site → Import from Git) — it will deploy automatically on every push using `netlify.toml`.
- **Local preview**: open `index.html` directly in a browser, or serve with any static server, e.g. `npx serve .`.
