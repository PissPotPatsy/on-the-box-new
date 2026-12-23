# For AI coding tools

- The source is `data/` and `src/`. `site/public/index.html`, the guides and the zip are built from it. Never edit them, and do not recreate a `files/` folder.
- After any change run `npm run build` and `npm test`. Both must pass.
- Do not write one-off scripts to add a row. Edit the JSON.
- Every row has English and Spanish in the same record. Change both.
- Never remove a title's last service because JustWatch does not list it. Check the service's own site.
- Unlicensed or unofficial sites are `"type": "flagged"`, with a reason. They stay in their own section and never appear as normal services.
- Adult rows stay behind the 18+ question and never appear in search or Kids.
- Do not commit screenshots.
- Do not write "checked on" dates unless the check was really done.
