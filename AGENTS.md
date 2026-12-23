# For AI coding tools

The owner works only from a phone. Do the work yourself: never ask him to run a command, open a terminal or edit a file. Show him a preview link and explain in plain words, a few lines at most. Ask before you publish.

- The source is `data/` and `src/`. `site/public/index.html`, the guides and the zip are built from it. Never edit them, and do not recreate a `files/` folder.
- After any change run `npm run build` and `npm test`. Both must pass.
- Do not write one-off scripts to add a row. Edit the JSON.
- Every row has English and Spanish in the same record. Change both.
- Never remove a title's last service because JustWatch does not list it. Check the service's own site.
- Unlicensed or unofficial sites are `"type": "flagged"`, with a reason. They stay in their own section and never appear as normal services.
- Adult rows stay behind the 18+ question and never appear in search or Kids.
- Do not commit screenshots.
- The PDF guides need Playwright (`npm run build && python3 tools/print-guides.py && npm run build`). If you cannot run it, leave the PDFs alone and say so.
- If you change `site/public/service-worker.js`, raise the number in `CACHE`.
- After publishing, open the live page and check that it is the new one.
- Do not write "checked on" dates unless the check was really done.
