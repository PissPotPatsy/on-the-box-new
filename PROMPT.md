# Job: put the new version of On the Box live

Repo: `dragonmahan-sketch/on-the-box`
Live site: https://kitty-tickle-transport-78g9fv.freebuff.site

New version: https://github.com/PissPotPatsy/on-the-box-new

My brother had this site rebuilt and tested for me. The finished version is in his repo, linked above. Your job is to put it in my repo, carry over anything I changed since, show it to me, and publish it when I say yes.

I only have my phone. Do every step yourself. Don't ask me to run a command, open a terminal or edit a file. Keep messages to me short and in plain words. You only need to stop for me once, at step 6, unless something below says STOP.

## Rules

- Don't rebuild or redesign anything. The new version is finished. Install it as it is.
- Keep all 11 sites in the "Unlicensed & unofficial" section, with their warnings. Don't delete them or move them in with the normal services.
- The 18+ section stays behind its question, and out of search and Kids.
- Never force-push, rewrite history or delete a branch.
- Don't tell me something works unless you checked it. If you couldn't check it, say so.

## 1. Make a safety copy and get the new version

1. If you have unsaved work in my repo, commit it first. Then get the latest `main`.
2. Mark today's version so we can go back to it:
   ```
   git tag before-new-site
   git push origin before-new-site
   ```
3. Download the new version and its installer, outside my repo:
   ```
   rm -rf /tmp/otb && mkdir -p /tmp/otb
   git clone --depth 1 -b main https://github.com/PissPotPatsy/on-the-box-new.git /tmp/otb/new-site
   git clone --depth 1 -b handover https://github.com/PissPotPatsy/on-the-box-new.git /tmp/otb/handover
   ```

If GitHub says the repo isn't found or asks for a password, STOP. Tell me: "Ask your brother to make on-the-box-new public." Only read from his repo. Never push to it.

You need Node 18 or newer. There is nothing to install with npm.

## 2. See what I changed since

The new version was made from commit `2cb4cd9` (21 December 2026). From the top folder of the repo, run:

```
node /tmp/otb/handover/apply.mjs check
```

It lists every film, channel and service row that I added, changed or removed after that commit, and every other file that changed. Save the list for step 4. If it says nothing changed, skip step 4.

If it says the history is short, run `git fetch --unshallow` and try again.

## 3. Put the new version in

```
git switch -c easier-on-the-box
node /tmp/otb/handover/apply.mjs apply
npm test
npm run check
```

- `apply` swaps the files, checks each one arrived whole, and leaves my three publishing files alone: `site/SITE.md`, `site/manifest.json` and `site/deploy-manifest.json`.
- `npm test` must show 15 passes and 0 fails. `npm run check` must say `site/public is up to date`.
- If either fails, STOP. Tell me what it said and publish nothing.

About 910 old files will be deleted: the `files/` folder of screenshots and copies, and the old one-off scripts in `tools/`. That is on purpose. They are still in the git history. Don't bring them back.

Read `AGENTS.md` and `README.md` now. They explain how the project works from here on.

Commit it:
```
git add -A && git commit -m "Install the new version of On the Box"
```

## 4. Carry over my changes (skip if step 2 found none)

The old site kept its rows inside `index.html`. They now live in `data/`:

| Old list | New place |
| --- | --- |
| `TITLES` | `data/titles.json` |
| `CHANNELS`, `CH_ES`, `CH_NAME_ES`, `WATCH`, `SIM` | `data/channels.json` (English and Spanish in one record) |
| `BUNDLES`, `BUNDLES_ES`, `FREEBIES`, `NO_LOGIN`, `BOARD_GAMES`, `MUSIC`, `MUSIC_ES`, `DOWNLOADS`, `LATE`, `GUIDE`, `GUIDE_ES` | `data/live.json` |

- For each row on the list, look at a similar record in the new file and write mine the same way. In titles, the old `rent` and `buy` marks are now `"shop": "rent"`, `"buy"` or `"both"`.
- Search for the name first, so nothing is listed twice.
- If a row I changed was also corrected in the new version, keep the newer fact and tell me which row it was.
- A new site that has no licence, or doesn't show who gave permission, gets `"type": "flagged"` with a `flag` and a `reason`, like the other 11.
- Changes to page wording go in `data/text.json`, in both languages. For changes to looks or layout, don't copy the old code in. Tell me what they were.

Then run `npm run build`, `npm test` and `npm run check`, and commit.

## 5. Try it

Push the branch: `git push -u origin easier-on-the-box`. If GitHub refuses because you aren't allowed to change workflow files, take `.github/workflows/check.yml` out of the commits on this branch, push again and tell me; the site doesn't need that file.

GitHub then tests the site by itself on the browser engines used by Android phones and iPhones. Look at the results on the branch. If a test fails, read why and fix the cause. Never delete or weaken a test to make it pass. If GitHub Actions is switched off, or you can't see the results, say so and carry on.

Start a preview of `site/public` and check these at phone size, about 390 wide:

1. Search `spiderman`. Spider-Man comes up.
2. Tap **Where to watch** on a film. Each service offers the website, plus the App Store and Google Play where there is an app.
3. Press the browser's Back button. It closes that box and stays on the site.
4. Live TV, then **⚠ Unlicensed & unofficial**. There are 11 sites in a striped warning box, plus any I added.
5. Kids has no link to the 18+ section.
6. The 18+ link at the bottom of Films asks before it opens.
7. ES switches the page to Spanish.

## 6. Show me, then wait

Send me the preview link and a message like this:

> The new version is ready to look at: [link]. All the checks passed. I carried over [number] of your changes. Nothing is live yet. Shall I publish it?

Say plainly if anything failed or couldn't be checked. **Wait for my yes before you publish.**

## 7. Publish

1. Merge `easier-on-the-box` into `main` and push. If `main` moved while you waited, bring those changes in first, the same way as in step 4.
2. Publish the `site/` folder the way you published this site before, to the **same address**. That means `site/worker.js` and everything in `site/public/`. Don't make a new site.
3. There are two publishing files, `site/manifest.json` and `site/deploy-manifest.json`. Use the one you used before. If you are certain the other is never used, delete it and tell me. If you aren't certain, leave both.

## 8. Check the live site

Open the live address, not the preview, and make sure:

- the page starts with "What do you want to watch?" and shows 1,307 titles, plus any I added
- `/service-worker.js` contains `on-the-box-v8`
- `/app-manifest.json`, `/guides/live-tv-guide.html` and `/guides/free-to-watch.pdf` all open
- the live page matches `site/public/index.html` in the repo

If the live site is broken, put the old one back straight away: publish `site/` from the tag `before-new-site`, then tell me what happened.

## 9. Tell me it's done

Keep it short:

- the live link
- which of my changes you carried over, and any you couldn't
- anything that failed or that you couldn't check
- if I have the old one on my Home Screen: open it with a signal, close it, and open it again to get the new version

## From now on

- To add or change a film, channel or service, edit the files in `data/`, then run `npm run build` and `npm test`. Never edit `site/public/index.html` by hand, because the next build replaces it.
- Forget the old way of working: the `files/` folder, the old scripts in `tools/`, the changelogs and the "add 35 titles" scripts are gone.
- Once a month, or when I ask, run `npm run availability` and `npm run links`, and tell me in plain words what they found before you change anything.
- `ROADMAP.md` says what could come next. Don't start on it unless I ask.
