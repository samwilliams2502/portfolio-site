# Samuel Williams: portfolio site

A plain HTML/CSS/JavaScript site, hosted free on GitHub Pages. There's nothing to install or build. You edit text files and upload them.

You can edit any file in a plain text editor. [VS Code](https://code.visualstudio.com/) is free and makes it easier.

---

## Preview the site on your computer

1. Open PowerShell in the `portfolio-site` folder. In File Explorer, open the folder, click the address bar, type `powershell` and press Enter.
2. Run:
   ```powershell
   python -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser.
4. To stop it, click the PowerShell window and press `Ctrl` + `C`.

The scorecard shows **sample forecasts** on your computer so you can see how it looks. A yellow box marks them. To see what the live site will show, open http://localhost:8000/scorecard.html?live

---

## Everyday updates

### Edit the home page text
Open `index.html`. The intro and the bio are marked with comments (`<!-- INTRO -->`, `<!-- BIO -->`). Change the words between the `<p>` and `</p>` tags. Leave the tags themselves alone.

### Add a weekly brief
1. Open `briefs.html`.
2. Find the comment that starts `ADD A BRIEF`. Copy the four lines from `<li>` to `</li>`.
3. Paste them on a new line just under `<ul class="dated-list">`, so the newest brief is at the top.
4. Fill in the date (e.g. `3 December 2026`), the Substack link and the title. The summary line is optional: one sentence on what the brief covers. Delete that line if you don't want it.
5. Save the file. The "coming soon" line disappears by itself once there's a brief.

The list is written straight into the page (not added by JavaScript) so that search engines and AI tools, which often don't run JavaScript, can read it.

### The series name
The weekly series is called **Base Case** (https://basecases.substack.com/). If you ever rename it, change it in `briefs.html` (title, description and heading), the home page, the scorecard page and the footer of every page.

### Update your CV
Save the new PDF as `files/Samuel_Williams_CV.pdf`, replacing the old one. Keep the same file name so the download link still works.

---

## Connect your Google Sheet to the scorecard

1. In your Google Sheet, put these exact column names in row 1:
   `id, question, probability, date_made, resolve_by, outcome, brief_url`
   - **probability:** `0.7` or `70` both work.
   - **dates:** `2026-12-03` or `03/12/2026` both work.
   - **outcome:** `1` if it happened, `0` if not, and blank while it's still open.
2. Go to **File → Share → Publish to web**.
3. Choose the sheet with your forecasts and **Comma-separated values (.csv)**, then click **Publish**. Copy the link.
4. Open `js/scorecard.js` and find this line near the top:
   ```js
   var FORECASTS_CSV_URL = "data/forecasts.csv";
   ```
   Replace `data/forecasts.csv` with your link, keeping the quote marks.
5. Save, then check http://localhost:8000/scorecard.html?live

From then on, the site updates whenever you edit the Sheet. Google can take about five minutes to refresh its published copy.

---

## Publish on GitHub Pages (first time)

1. Create a free account at https://github.com.
2. Install **GitHub Desktop** from https://desktop.github.com and sign in.
3. In GitHub Desktop, choose **File → Add local repository**, pick the `portfolio-site` folder, and click **create a repository** when it offers. Leave the settings as they are.
4. **Run the pre-publish checks below.**
5. In the left panel, check that **no `materials/` files and no `sample-forecasts.csv` appear** in the list of changes. The `.gitignore` file hides them. If you see them, stop and ask for help.
6. Type a short summary (e.g. "First version") and click **Commit to main**.
7. Click **Publish repository**. Untick **Keep this code private** (Pages needs a public repository on a free account), then click **Publish**.
8. On github.com, open the repository and go to **Settings → Pages**. Under "Build and deployment", set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then click **Save**.
9. After a minute or two, the page shows a temporary address, something like `https://your-username.github.io/portfolio-site/`. Next, follow "Connect samuelcwilliams.co.uk" below. Your CV and LinkedIn link will be **https://samuelcwilliams.co.uk**.

---

## Connect samuelcwilliams.co.uk (one time)

The `CNAME` file in this folder already tells GitHub the site's address is `samuelcwilliams.co.uk`. Don't delete or rename it.

Do these in order. Your GitHub username is `samwilliams2502` and the repository is https://github.com/samwilliams2502/portfolio-site. Pages is already switched on (from the `main` branch) with the custom domain set, so step B is done. It's kept below in case you ever need to redo it.

**A. Verify the domain with GitHub.** This stops anyone else from using your domain on GitHub.
1. On github.com, click your profile picture (top right), then **Settings → Pages** in the left menu. This is your *account* settings, not the repository's.
2. Click **Add a domain**, type `samuelcwilliams.co.uk` and click **Add domain**.
3. GitHub shows a TXT record with a name and a value. Add it at your registrar (see "DNS records" below), then come back and click **Verify**. It can take a few minutes to an hour to work.

**B. Set the custom domain on the site.**
1. Open the `portfolio-site` repository on github.com, then go to **Settings → Pages**.
2. Under **Custom domain**, type `samuelcwilliams.co.uk` and click **Save**.

**C. Add the DNS records at your registrar** (the next section).

**D. Turn on HTTPS.**
1. Back in the repository's **Settings → Pages**, wait for the message "DNS check successful". This can take from a few minutes up to 24 hours.
2. Tick **Enforce HTTPS**. If the box is greyed out, GitHub is still issuing the security certificate. Try again in an hour.

When it's done, `https://samuelcwilliams.co.uk` shows the site. `www.samuelcwilliams.co.uk` and the old `github.io` address both redirect to it automatically.

### DNS records

The domain is registered with **Namecheap**. To find its DNS settings:
1. Log in at https://www.namecheap.com.
2. Click **Domain List** in the left menu.
3. Click **Manage** next to `samuelcwilliams.co.uk`.
4. Open the **Advanced DNS** tab. Make sure **Nameservers** on the Domain tab is set to **Namecheap BasicDNS**, which it is by default.

**First, delete Namecheap's two parking records** under **Host Records**, using the bin icon next to each:
- **CNAME Record**, host `www`, value `parkingpage.namecheap.com`
- **URL Redirect Record**, host `@` (it may show `http://www.samuelcwilliams.co.uk/`)

Delete any other `@` or `www` record too.

Then click **Add New Record** once for each row below. Pick the type, fill in Host and Value, leave TTL on **Automatic**, and click the green tick to save.

| Type  | Name / Host | Value / Points to |
|-------|-------------|-------------------|
| A     | `@`         | `185.199.108.153` |
| A     | `@`         | `185.199.109.153` |
| A     | `@`         | `185.199.110.153` |
| A     | `@`         | `185.199.111.153` |
| AAAA  | `@`         | `2606:50c0:8000::153` |
| AAAA  | `@`         | `2606:50c0:8001::153` |
| AAAA  | `@`         | `2606:50c0:8002::153` |
| AAAA  | `@`         | `2606:50c0:8003::153` |
| CNAME | `www`       | `samwilliams2502.github.io` |
| TXT   | `_github-pages-challenge-samwilliams2502` | the code GitHub shows you in step A |

Notes:
- **`@`:** this means the domain itself.
- **Host:** Namecheap adds `.samuelcwilliams.co.uk` to the end automatically, so type only what's in the Host column.
- **Don't add a wildcard record** (`*`).

To check your records, open https://dnschecker.org, enter `samuelcwilliams.co.uk`, choose "A" and click Search. The four `185.199.x.153` addresses should appear.

### Later updates
Make your changes, run the pre-publish checks, then in GitHub Desktop click **Commit to main** and **Push origin**. The live site updates within a few minutes.

---

## Pre-publish checks (every time)

- [ ] **Forecast data is real or empty.** In `js/scorecard.js`, `FORECASTS_CSV_URL` is either `"data/forecasts.csv"` or your published Google Sheet link. It must never point to sample data.
- [ ] `data/forecasts.csv` contains only the header row (or real forecasts). There are no `[Sample]` rows.
- [ ] Open http://localhost:8000/scorecard.html?live. There is **no "Sample data, local preview only" box**. With no real resolved forecasts, it says **"currently 0 resolved"**.
- [ ] GitHub Desktop's change list shows nothing from `materials/` and no `sample-forecasts.csv`.
- [ ] The `CNAME` file is still there and contains only `samuelcwilliams.co.uk`.
- [ ] The only email on the site is samuelwilliams2502@gmail.com.
- [ ] Each page looks right on your phone after publishing.
