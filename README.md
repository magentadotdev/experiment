# Trixie Remote Lab

A small GitHub Pages dashboard for submitting and viewing requests about an experimental Debian environment.

## Current capabilities

- Creates requests through GitHub Issues.
- Displays open issues from the public repository.
- Refreshes the request queue on demand.
- Uses no embedded credentials or browser-side secrets.

## Important limitations

GitHub Pages is static hosting. This project does **not** connect to a live machine, provide a remote desktop, execute shell commands, or allow ChatGPT to monitor requests continuously. Requests must be reviewed manually in the GitHub issue queue.

The repository and issue queue are public. Never submit passwords, access tokens, private data, or sensitive commands.

## Enable GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub will publish the site at:

https://magentadotdev.github.io/experiment/

## Files

- `index.html` — dashboard structure
- `style.css` — dark lab styling
- `app.js` — public GitHub Issues queue reader
