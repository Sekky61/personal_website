---
name: article-artwork
description: Create or revise procedural cover illustrations for articles on this site, from visual direction through optimized asset and article metadata.
---

# Article artwork

Use this skill for cover art and illustration work tied to an article in this repository.

## Workflow

1. Read the article's frontmatter and relevant body text. Inspect how article images are displayed and cropped.
2. Inspect the light and dark theme tokens in `src/styles/material-tokens/theme/` and the palette in `src/styles/material-tokens/palette.css`. Choose a deliberate contrast that works against both themes.
3. Identify the actual subject or brand mark. Use a repository asset or an authoritative vector source, and preserve required attribution. Do not substitute a vaguely similar icon for a requested logo.
4. Build the illustration with code-generated vector or procedural artwork. This project prefers code over image-generation tools for article art; retain that preference unless the user explicitly changes it.
5. Give the composition a legible visual rule and controlled variation. Avoid both an unvaried grid and arbitrary scattering. Prefer coherent curves, flows, or fields that support the subject. Add article-specific clues as restrained details within the composition so the main motif stays dominant.
6. Render the real output and inspect its full-size appearance and thumbnail readability. Correct issues in the rendered artifact before finishing.
7. Keep source code grouped by article: put the generator at `src/content/articles/<slug>/generate_title.py`, not in the root `scripts/` directory. Write the exported image to `public/articles/<slug>/`, and update the article's `titleImage` reference. Preserve existing assets unless the user asks to replace or remove them.
8. Show the result inline. Link the generator and image, and report the output dimensions and file size.

Keep the generator deterministic and runnable from the repository. Record non-obvious source attribution and any required rendering dependency alongside it. Validate the generated file's format, dimensions, size, and article reference; run broader project checks only when requested or needed for a code change.
