# swiyu-support-wizard

Support wizard for organizations using swiyu. The site is built with [Jekyll](https://jekyllrb.com/)
and published via GitHub Pages — GitHub builds it automatically, there is no build step to run yourself.

## Structure

| Path                    | Purpose                                                    |
| ----------------------- | ---------------------------------------------------------- |
| `_data/wizard.yml`      | Decision tree: questions, options and result pages (DE/EN) |
| `_data/i18n/*.yml`      | UI texts per language (title, buttons, footer, …)          |
| `_layouts/default.html` | Page skeleton (header, hero, content, footer)              |
| `_includes/`            | Header, hero, footer and the wizard template               |
| `de/`, `en/`            | One page per language                                      |
| `index.html`            | Redirects to the language matching the browser settings    |
| `assets/`               | CSS, JavaScript (step navigation) and images               |

### Editing the wizard

All questions and answers live in `_data/wizard.yml`. The first entry is the start step,
`next` links an option to the following step, and steps without `options` are result pages
(their `body` is Markdown).

### Adding a language

1. Add the language code to `languages` in `_config.yml`.
2. Add `_data/i18n/<lang>.yml`.
3. Add the texts for `<lang>` in `_data/wizard.yml`.
4. Add `<lang>/index.html` (copy of `de/index.html` with `lang` and `permalink` adjusted).

## Development

Run the site locally with Docker (no Ruby installation needed):

```sh
docker run --rm -it -p 4000:4000 -v "$PWD":/site -w /site ruby:3.3 \
  sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
```

or, with Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/swiyu-support-wizard/ — the path matches the one on GitHub Pages.

## Deployment

In the repository settings under **Pages**, choose **Deploy from a branch** with `main` and `/ (root)`.
