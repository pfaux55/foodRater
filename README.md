# FoodRater

This project is set up to deploy for free on GitHub Pages.

## Publish it

1. Create a new public GitHub repository.
2. In this folder, initialize git if needed:
   `git init`
3. Commit the files and push to the `main` branch of that GitHub repository.
4. In the repository on GitHub, open **Settings > Pages** and make sure the source is **GitHub Actions**.
5. After the workflow finishes, your site will be live at:
   `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

## Notes

- The deployment workflow is in `.github/workflows/deploy.yml`.
- Because this is a plain static site, no build step is required.
- Vote data is stored in `localStorage`, so each browser/device keeps its own separate rankings.
