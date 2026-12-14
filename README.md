# DiRT Techniques Catalogue (Jekyll prototype)

The homepage styling and decision-tree behaviour are based on prototype v13. Content is now data-driven.

## Deploy on GitHub Pages

1. Create a GitHub repository and upload the files (including `.github/workflows/pages.yml`).
2. In **Settings → Pages**, select **GitHub Actions** as the build/deployment source.
3. Push to the `main` branch. The workflow builds Jekyll and publishes `_site`.

For local development (if Ruby and Bundler are available): `bundle install` then `bundle exec jekyll serve`.
Unlike the earlier HTML prototype, the Jekyll source `index.html` cannot be opened directly: it must be built.

## Edit content

- `_data/categories.yml`: category order, title, description, question, and colours. The YAML order controls both category and decision-tree order.
- `_techniques/*.md`: one technique per file. `category` must match a category `id`.
- `image`: optional site-root-relative image path such as `/assets/images/unit-testing.png`; empty values show a neutral image placeholder.
- Markdown body: longer technique information for the future reverse side. Currently displayed on a separate technique page.

Templates are in `_layouts` and `_includes`. CSS and JS are in `assets`.

## Logo

Add your own image at `assets/images/dirt_logo.webp` (the file is not included). The header already references this exact path.
