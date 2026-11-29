# SLX MUSIC

A simple installable PWA that collects the YouTube playlist links you supplied.

## Included links
- 8 distinct playlist IDs
- 1 featured YouTube video
- The repeated `RDb6b-0dHYKaM` link was deduplicated.

## Run locally
Open `index.html` in a browser for a quick preview. PWA install and service worker require HTTPS or localhost.

## Deploy with GitHub + Render (Android-friendly workflow)
1. Extract `SLX-MUSIC.zip` on your phone.
2. Create a GitHub repository named `slx-music`.
3. Upload all files and folders from this ZIP to the repository root (not the ZIP file itself).
4. In Render, choose **New + → Static Site**, connect your GitHub repository.
5. Use these settings:
   - Build Command: leave blank
   - Publish Directory: `.`
6. Deploy. Render will provide a public HTTPS URL.
7. Open that URL in Chrome on Android. Use the browser menu → **Add to Home screen** or the app's Install app button if available.

## Important YouTube note
The `RD...` IDs are YouTube-generated mix/radio playlist IDs, not necessarily ordinary public playlists. YouTube may refuse to embed some of them, or may change their contents. If an embedded player does not load, tap **Open on YouTube**. The app does not download or host music; playback is handled by YouTube and subject to YouTube's availability, account, region, and embedding restrictions.

## Edit playlist titles
Open `app.js` and change the `title` values in the `playlists` array. Keep each `id` unchanged unless you are replacing a playlist.
