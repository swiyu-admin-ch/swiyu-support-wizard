# Editing texts in the support wizard

![Editing Texts – beginner's guide to the swiyu Support Wizard](editing-texts-cover.svg)

This guide is for everyone who wants to change texts in the wizard. All you need is a
browser and a GitHub account with write access to this repository. No programming
knowledge is required.

Every change goes through a **pull request (PR)**: a proposed change that someone from the
development team reviews and approves. Only then is it published, so you cannot break
anything directly.

## 1. Where is which text?

| What                                                                 | File                                      |
| -------------------------------------------------------------------- | ----------------------------------------- |
| Questions, options and result pages                                  | `_data/wizard.yml`                        |
| General texts: buttons, headings, "Category:", messages              | `_data/i18n.yml`                          |
| Page title and introduction in the coloured area at the top          | `de/index.html`, `fr/index.html`, `it/index.html`, `en/index.html` |

The texts for all four languages are listed directly below each other (`de:`, `en:`, `fr:`, `it:`).

### Finding the right entry

Every step in the wizard has a number, the same as in the Confluence table
"B2B wizard RESULTS TEXTS". It is shown in the browser's address bar after the `#`, e.g.
`…/de/#1.2.3` → entry **1.2.3**.

Then search for `id: "1.2.3"` in `_data/wizard.yml`. In the file view on GitHub, open the
search with **Ctrl+F** (Mac: **Cmd+F**).

## 2. Changing a text and creating a pull request

1. Open the repository on GitHub and click the file, e.g. `_data/wizard.yml`.
2. Click the **pencil icon** ("Edit this file") at the top right.
3. Change the text. Follow the rules in [section 3](#3-rules-for-texts).
4. Click **Commit changes…** at the top right.
5. In the dialog:
   - **Commit message:** briefly describe the change, e.g. `Fix FR text of 1.2.3`.
   - Select **Create a new branch for this commit and start a pull request**
     (do not save directly to `main`).
   - Click **Propose changes**.
6. On the next page, click **Create pull request**. If possible, add someone from the
   development team under **Reviewers** on the right.

To change another file in the same PR: switch from `main` to your new branch (e.g.
`patch-1`) at the top left, open the file and edit it as above, but choose
**Commit directly to the `patch-1` branch** when saving.

### What happens next

1. The development team reviews the PR and approves it or asks questions (as a comment in
   the PR; you will be notified by e-mail).
2. After the merge, the site is rebuilt automatically. The change is online after 1–2
   minutes. Reload the page in the browser if needed (**Ctrl+F5**).

## 3. Rules for texts

The files are written in YAML. It is easy to read, but sensitive to a few things. The
safest approach is to **only change the text after `de:`, `fr:` etc.** and leave everything
else as it is.

### Do not change

- The indentation at the start of a line. It consists of **spaces**, not tabs, and the
  number of spaces matters.
- The words before the colon (`id:`, `label:`, `text:`, `de:` …).
- The numbers in `id:` and `options:`. They define the flow of the wizard.
- Lines starting with `#` are comments and are not shown on the site.

### Quotation marks

If a text contains **a colon followed by a space** (`: `) or starts with a special character
(`"`, `'`, `*`, `#`, `[`, `{`, `>`, `|`, `-`, `@`), the whole text must be enclosed in double
quotation marks:

```yaml
de: "Wählen Sie die passende Anlaufstelle:"
fr: "Choisissez le bon interlocuteur :"
```

If a text is already in quotation marks, leave them. Write double quotation marks *inside*
such a text as `\"`, or use guillemets instead: «…».

Apostrophes as in `d'amélioration` or `un'opzione` are fine.

### Texts with several paragraphs

Some texts start with `|`. The text is then on the following lines, **indented further**
than `de:`. An empty line starts a new paragraph:

```yaml
          de: |
            Arbeiten Sie mit einem IT Service Provider zusammen?

            Falls ja, wenden Sie sich bitte zuerst an Ihren IT Service Provider.
```

All lines of the text must have the same indentation.

### Formatting (only in `text:` and `after:`)

| Syntax                              | Result        |
| ----------------------------------- | ------------- |
| `**important**`                     | **important** |
| `[link text](https://example.com)`  | a link        |

Headings (`subtitle:`), check questions (`check:`), options (`label:`) and link texts are
shown as they are; formatting does not work there.

### Links

A link is a block of its own with `label:` (link text) and either

- `url:` – one address for all languages, or
- `urls:` – one address per language (`de:`, `en:`, `fr:`, `it:`).

```yaml
      - link:
          label:
            de: GitHub Discussions
            en: GitHub Discussions
            fr: GitHub Discussions
            it: GitHub Discussions
          url: https://github.com/orgs/swiyu-admin-ch/discussions
```

### Update all languages

When you change the content of a text, please update all four languages. If a translation
is not available yet, mention it in the description of the PR.

## 4. Larger changes

New questions, new result pages or a different order require changes to the structure.
Please create an [issue](https://github.com/swiyu-admin-ch/swiyu-support-wizard/issues)
with a description or a link to the updated Confluence page. The development team will
implement it.

## 5. Notes for reviewers (development team)

GitHub does not validate YAML when editing in the browser. An error only shows up in the
build after the merge: the site is not updated, and "pages build and deployment" is red in
the **Actions** tab. So before merging, check:

- Was only text changed (**Files changed** view of the PR)?
- Are indentation and quotation marks correct?
- If in doubt, build the branch locally (see [README](README.md#development)).
