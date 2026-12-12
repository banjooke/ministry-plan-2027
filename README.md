# Ministry Plan 2027

A phone-friendly app showing the 2027 **Friday prayer meetings** and **Sunday services**:
who is on next, the full plan by month or date, and each person's own turns.
It installs on a phone's home screen and works offline.

## Files

| File | What it is |
|---|---|
| `index.html` | The app. You do not need to edit this. |
| `data.js` | **The plan. This is the only file you edit** (names, times, dates). |
| `sw.js` | Makes the app work offline. Change `CACHE_VERSION` after each update. |
| `manifest.webmanifest`, `icons/` | Home-screen install details and icons. |

## Put it online (GitHub Pages, free)

1. Create a free account at github.com and sign in.
2. Select **New repository**. Name it `ministry-plan-2027`, choose **Public**, then **Create repository**.
3. Select **uploading an existing file**. Drag in everything from this folder (including the `icons` folder and the `.nojekyll` file), then **Commit changes**.
4. Go to **Settings, Pages**. Under "Branch" choose `main` and `/ (root)`, then **Save**.
5. After 1 to 2 minutes your address appears: `https://YOUR-USERNAME.github.io/ministry-plan-2027/`. Share this link.

## Change the plan later

1. In your repository, open `data.js` and select the pencil icon (Edit).
2. Change names between the quotes. Keep the quotes and commas. Update `updated` near the top.
3. Open `sw.js` and change `CACHE_VERSION` (for example `"v1"` to `"v2"`).
4. Select **Commit changes**. The live page updates within a couple of minutes.

## Install on a phone

- **iPhone (Safari):** Share button, then **Add to Home Screen**.
- **Android (Chrome):** menu (three dots), then **Install app** or **Add to Home screen**.

## Good to know

- The repository is public, so anyone with the link can see the plan and names. For a private option, use a paid GitHub plan or another host.
- Names must be spelled the same everywhere in `data.js`.
- A broken comma or quote in `data.js` shows a "plan data could not be loaded" message. Undo the last edit in GitHub (History, Revert) and try again.
