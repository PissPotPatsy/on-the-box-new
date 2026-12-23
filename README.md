# On the Box

Type a film, show or channel and see where to watch it in the UK, with links to watch online or get the app. English and Spanish. No accounts, no tracking.

The site is one page that also works offline. It is built from plain data files, with no packages to install.

## Change something

| To change | Edit |
| --- | --- |
| A film or series | `data/titles.json` |
| A channel, its numbers or its link | `data/channels.json` |
| A streaming service, or its web and app links | `data/services.json` |
| The Live TV lists: free, pay, guide, music, downloads | `data/live.json` |
| Any words on the page, in either language | `data/text.json` |
| The web address and the "updated" dates | `data/site.json` |
| How it looks or works | `src/` |

Then:

```
npm run build
npm test
```

Commit the change with the rebuilt `site/public/`. **Never edit `site/public/index.html` by hand**: the next build replaces it.

## What the fields mean

A title: `t` name, `y` year, `k` movie or tv, `g` genre, `s` services, `shop` rent, buy or both, `r` 18 if rated 18, `w` 1 if led by women, `d` description, `n` a note, `url` the exact page on a service, `notFamily` keeps an adult cartoon out of Kids.

A channel's `type` decides where it shows:

| type | Where it shows |
| --- | --- |
| `channel` | Live TV, Channels |
| `site` | Live TV, Watch free |
| `service` | Live TV, Pay TV |
| `flagged` | Only in "Unlicensed & unofficial". Needs `flag` (`unlicensed` or `unclear`) and a `reason` |
| `notuk` | Only when someone searches for it |
| `adult`, `adultsite` | Only behind the 18+ question |

## Other commands

- `npm run availability` compares services and 18 ratings with JustWatch. It reports and never changes anything.
- `npm run links` looks for dead links.
- `python3 tools/print-guides.py` reprints the PDF guides (needs Playwright). Build before and after.
- `python3 test/browser_test.py` uses the site in a real browser (needs Playwright). Add `--browser webkit` for the iPhone's engine. GitHub runs both on every push.

`site/` is what gets published. What comes next is in [ROADMAP.md](ROADMAP.md).
