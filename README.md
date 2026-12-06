# Arjun Kapur | Engineering Portfolio

A static HTML, CSS, and JavaScript site. Open `index.html` in a browser for a quick local preview. No dependencies or build step are required. To serve it over HTTP from this directory, run `python -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/.

## Add a project

1. Copy `templates/project-page.html` into `projects/` and use a lowercase, hyphenated filename.
2. Edit the page title, description, discipline, and heading. Fill the applicable sections from reviewed sources. Remove unused sections and placeholders.
3. Put approved photographs, CAD renders, or plots in `assets/media/<project-name>/`. Include descriptive alt text, actual image dimensions, and captions. Record conditions and units for quantitative results and distinguish measurements from simulations.
4. Copy a project card in `index.html`. Update its title, category, and relative link. To add a thumbnail, insert an image before the category and use the same relative media path from the homepage.
5. Preview the new card and page on desktop and mobile. Commit and push the changes to the publishing branch.

## Update your public profile

Edit About Me, Research and Experience, Technical Skills, Resume, and Contact in `index.html`. To add an approved resume PDF, put a public copy in `assets/media/` and replace the Resume paragraph with a link. To add an approved hero image, follow the comment in the hero section.

Keep original source documents, private contact details, and unapproved material outside this repository. Review image metadata and redact identifying or sensitive details before committing public copies. Files removed from a Git repository can remain in its history.

## Publish on GitHub Pages

1. Use the public repository `arjunk266.github.io` under the existing GitHub account.
2. Put these files at the repository root on `main`. Include `.nojekyll`.
3. In GitHub, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**. Save.
4. Once the Pages deployment succeeds, open [arjunk266.github.io](https://arjunk266.github.io/) and test the homepage and a project link. Future pushes to `main` update the site automatically.

[GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)
