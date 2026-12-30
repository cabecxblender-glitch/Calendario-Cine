# 🎬 Calendario de Cine

A film diary shown as a calendar, built from a Letterboxd export. The interface is in Spanish.

**Live site:** https://cabecxblender-glitch.github.io/Calendario-Cine/

## Features

- Monthly calendar with every film from your Letterboxd diary
- Posters and backdrops from TMDB, or your own poster
- Ratings, reviews, rewatches and a Spotify soundtrack search for each film
- Your own photos on any day with a film
- Cinema-style theme

## How to use it

1. In Letterboxd, go to **Settings → Data → Export your data**.
2. Open the site, click **Cargar mi Letterboxd** and choose the ZIP (or `diary.csv`).

Only diary entries with a watched date appear.

## Run your own copy

1. Fork or copy this repository.
2. Get a free API key from [TMDB](https://www.themoviedb.org) and paste it into `const TMDB_KEY=''` in `index.html`.
3. Enable **Settings → Pages → Deploy from a branch → main**.

The key is visible to anyone who views the code.

## Automatic diary sync (optional)

The workflow in `.github/workflows/letterboxd.yml` reads a Letterboxd RSS feed every few hours and saves new entries to `rss.json`.

To use it in your copy:

- Change the username in the RSS URL inside the workflow.
- Change the `raw.githubusercontent.com` address in `index.html` to your repository.
- Check that the workflow is enabled under **Actions**, then open your site once with `?yo` at the end of the address.

GitHub may delay scheduled runs, and pauses them after about 60 days without repository activity.

## Privacy

Your imported diary, photos and custom posters are stored in your browser only. Film titles are sent to TMDB to find images, and external services receive your IP address. The `rss.json` file in this repository is public.

## Credits and legal

This product uses the TMDB API but is not endorsed or certified by TMDB.

This is a personal, non-commercial project. Posters, images, titles and trademarks belong to their respective owners. It is not affiliated with Letterboxd, Spotify or any film studio.
