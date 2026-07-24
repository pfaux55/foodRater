# FoodRater

FoodRater is a lightweight, browser-based food ranking game. Each round presents two foods and asks you to choose the better-looking option. Every vote updates the standings using an Elo-style rating system, so the leaderboard changes as you play.

The app includes 23 food categories, generated illustrations, win/loss counts, a running vote total, and a button to reset all scores.

## How it works

- Choose one of the two foods in the current matchup.
- The selected food gains rating points and the other food loses points.
- The leaderboard sorts foods by their current Elo rating.
- Your scores are saved in the browser with `localStorage`.

Because data is stored locally, rankings are private to the current browser and device. There is no backend or account system.

## Run locally

This is a static site with no dependencies or build step. Open `index.html` in a browser, or serve the folder with any local static file server.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` deploys the site automatically when changes are pushed to `main`.

1. Push this repository to GitHub.
2. In **Settings > Pages**, set the source to **GitHub Actions**.
3. Push to `main` or run the workflow manually from the **Actions** tab.

The site will be available at `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`.

## Project files

- `index.html` - page structure and accessible food-card template
- `styles.css` - responsive layout and visual styling
- `app.js` - food data, voting logic, Elo ratings, leaderboard rendering, and local persistence
- `.github/workflows/deploy.yml` - GitHub Pages deployment workflow