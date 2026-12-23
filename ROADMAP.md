# Roadmap

## Done on 22 December 2026

**1. Find it fast**
- [x] Search is the first thing on every screen
- [x] Search forgives spelling, accents, "&" and missing words
- [x] Four tabs, one Filters button, 40 results at a time
- [x] The tab, search and filters are in the web address, so Back, reload and sharing work

**2. Watch it**
- [x] "Where to watch" gives the website, the App Store and Google Play for each service
- [x] Channel cards have the same choice where there is an app
- [x] "What do you watch on?" shows only your channel numbers, and is remembered
- [x] The missing Sky, Virgin and Freesat numbers for the main channels are filled in

**3. Keep it honest and safe**
- [x] Unlicensed and unofficial sites have their own marked section, with a reason for each
- [x] The page no longer promises that everything is licensed
- [x] The 18+ section asks first, stays out of Kids and search, and can be switched off
- [x] Adult cartoons are out of the family list
- [x] The Chase, First Dates, Countryfile, Blue Peter and Newsround have their services back, and ten more empty titles have been looked up

**4. Make it last**
- [x] The offline app keeps the right home page
- [x] Data, styles and code are in separate files, with one build and automatic checks
- [x] Old screenshots, copies and one-off scripts are gone

**5. Good on a phone**
- [x] Back closes the "Where to watch" chooser; it used to leave the site
- [x] Back and reload return to the same place in the list
- [x] A new search brings the first answer back into view
- [x] The page no longer jumps while it loads, or scrolls behind the chooser
- [x] On a dead-slow signal the installed app opens the saved copy after three seconds
- [x] The Channels list opens about three times faster
- [x] A phone set to Spanish starts in Spanish
- [x] Every title compared with JustWatch UK: 324 gained a service, 28 films lost one that had ended, 92 gained the 18 badge
- [x] GitHub tests every change on Android's and the iPhone's browser engines

## Next

**6. Only a person can do these**
- [ ] Get a short web address, then change it in `data/site.json` and rebuild
- [ ] Decide which deploy file is real: `site/manifest.json` or `site/deploy-manifest.json`, and delete the other
- [ ] Ask whether UK online age-check rules apply to a page that links to adult sites
- [ ] Try it on a real iPhone, an Android phone, and a Samsung or LG TV

**7. Data**
- [ ] Work through [docs/titles-to-check.md](docs/titles-to-check.md)
- [ ] Run `npm run availability` and `npm run links` once a month
- [ ] Add an exact page (`url`) for the most searched titles, so "Watch online" lands on the show itself
- [ ] Find the App Store link for Rakuten TV, and for Sky Go on Sky Q

**8. Later**
- [ ] A watchlist kept on the device
- [ ] "My services": show what I can already watch first
- [ ] Arrow-key movement for TV remotes
- [ ] Shrink the old git history, which still holds the screenshots (everyone must clone again afterwards)
