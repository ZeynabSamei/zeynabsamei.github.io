# Zeynab Samei — Academic Website

A minimal, responsive academic personal website designed for GitHub Pages.

## Files and folders

- `index.html` — homepage
- `research.html` — research interests and projects
- `publications.html` — publications
- `teaching.html` — courses and resources
- `cv.html` — CV download page
- `contact.html` — contact information
- `assets/css/style.css` — site design
- `assets/js/site.js` — mobile navigation and footer year
- `assets/images/` — add your profile photo and other images here
- `files/` — add your CV PDF and public course files here

## Publish with GitHub Pages

1. Create a **public** repository named exactly `YOUR-USERNAME.github.io` (replace with your GitHub username).
2. Upload all files and folders from this project to the repository root. Do not upload the enclosing ZIP file as the only repository file.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then save.
6. Wait for deployment and open `https://YOUR-USERNAME.github.io`.

If you already created the repository, upload these files into that repository instead of creating another one.

## Personalize before sharing publicly

Search for `Zeynab Samei` and update any text you want to change. Review all content carefully.

1. **Profile photo:** upload a photo to `assets/images/` and replace the placeholder block in `index.html` with an image element, for example:
   `<img class="profile-photo" src="assets/images/zeynab.jpg" alt="Zeynab Samei">`
   If you use this, add `.profile-photo { width: 180px; height: 210px; object-fit: cover; }` to `assets/css/style.css`.
2. **CV:** upload your PDF as `files/Zeynab_Samei_CV.pdf`.
3. **Publications:** replace the example/template entry with verified publication details and DOI links.
4. **Teaching:** confirm course names and semester information; replace `#` links with actual files or pages.
5. **Profiles:** add the correct URLs for Google Scholar, ORCID, GitHub, and LinkedIn.
6. **Contact:** verify your email, office, and affiliation before publication.
7. Check the live website on both desktop and mobile.

## Adding a PDF or slide deck

Upload the file into `files/`, then link to it from an HTML page. Example:

`<a href="files/lecture-01.pdf">Lecture 1 slides (PDF)</a>`

Use descriptive filenames without spaces where possible.

## Updating content

- Text and page structure are in the `.html` files.
- Colors, spacing, and layout are in `assets/css/style.css`.
- Navigation behavior is in `assets/js/site.js`.

After editing on GitHub, click **Commit changes**. GitHub Pages will rebuild the website automatically.

## Important

This is a starter template. It does not include a real CV PDF, profile photograph, verified publication list, or real social profile URLs. Review and replace placeholder content before announcing the site.
