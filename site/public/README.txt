ON THE BOX — a where-to-watch page for the UK
=============================================

What this is
------------
A single-page website that answers one question: which UK service has the
film or series you want, and where do you watch live telly? Everything runs
in the browser — no server, no database, no accounts, no analytics.

What's in the folder
--------------------
on-the-box.html         the main download: the whole page in one file. Tap it
                        and it opens, with no unzipping and nothing to install
app-manifest.json       the copy the single on-the-box.html file looks for
guides/                 the printable live TV guides: live-tv-guide.pdf and
                        live-tv-guide-es.pdf, the same two as web pages, and
                        live-tv-guide-phone.pdf / -es.pdf: one column, for a
                        phone screen; adult-tv-guide.pdf / -es.pdf, the 18+
                        adult TV guide to print; plus free-to-watch.pdf /
                        -es.pdf and free-to-watch.html / -es.html, the
                        free-to-watch list to print
on-the-box/             the same page as a folder, for putting the site online
  index.html            the whole page: markup, styles and data in one file
  manifest.json         makes it installable as an app on a phone
  app-manifest.json     the manifest the page points at
  service-worker.js     offline support / cache refresh
  icon-180.png          home-screen icons
  icon-192.png
  icon-512.png
  icon-maskable-512.png
  guides/               the same guides and free list again, so the folder
                        works on its own
README.txt              this file
install-android.png     the Android install steps as a picture for your phone
install-android-es.png  the same picture in Spanish
README-es.txt           this file in Spanish

How to use it
-------------
The main download is on-the-box.html. It is the whole page in one file: tap it
where it downloaded and it opens - nothing to unzip, nothing to install, and
everything except the live links works without a connection.

The zip is for two other jobs. To put the site online, upload the contents of
on-the-box/ to any static host, keeping the file names as they are: no server,
no database, nothing to build. To install it as an app, use the live web
address, as the install section explains - browsers only offer that over
HTTPS. You can also open on-the-box/index.html straight from the folder.

Installing it as an app
-----------------------
Installing only works from the live web address, not from a saved file or a
copy shared over plain http: a browser can only install a page it reaches
over HTTPS. A copy opened either way now says this on the page, instead of
showing a button that cannot work there.

Open https://kitty-tickle-transport-78g9fv.freebuff.site and either press
the "Install app" button on the page or follow the steps for your device.

Android (Chrome) - installs as an app
  1. Open https://kitty-tickle-transport-78g9fv.freebuff.site in Chrome. Type
     or paste it; don't open it from a link inside another app, and not in a
     private tab.
  2. Tap the gold Install app / «Instalar app» button under the intro (the
     label follows the phone's language), then Install / «Instalar» in the
     sheet. Choose that, not "Add to Home screen".
  3. Open it from the app drawer, not a home-screen icon.
  4. To be sure it is a real app: Settings → Apps should list On the Box with
     an Uninstall button.

  If Settings > Apps has no On the Box entry, the phone made a shortcut
  rather than an app, and reinstalling won't change that. Chrome also won't
  install from a private tab, which is why step 1 says not to use one. Either
  way the page works normally - search, tabs, language, links and the offline
  copy - and the shortcut section below is the way to use it.

Android (Samsung Internet, Firefox, other browsers)
  These make a home-screen shortcut rather than an installed app, and the
  shortcut reopens the site inside the browser with its address bar. Firefox
  can't install websites at all; the page says so when you tap its button.
  Chrome is the one most likely to create a real app rather than a shortcut.

iPhone and iPad (Safari only)
  Chrome and Firefox on iPhone and iPad can't install sites. Open the address
  in Safari, tap the Share button, then "Add to Home Screen". It usually
  opens full screen from the home-screen icon.

On iPhone and iPad, use the live address rather than this download: Safari
can't open a page from inside a zip file.

Windows (Chrome or Edge)
  Click the install icon at the right-hand end of the address bar, or open the
  menu and choose "Install page as app" (Edge: "Apps", then "Install this site
  as an app"). It opens in its own window and gets a Start menu entry.

Checking the install on your phone
----------------------------------
Do these in order, in Chrome on the phone.

  1. Type or paste the address in the address bar. Do not open it from a
     link inside another app, and do not use a private tab.
  2. Look for the gold "Install app" button under the intro. It should be
     there on its own.
  3. Tap it. Chrome should offer Install. Choose that, not "Add to Home
     screen". If no sheet appears, note the words the page shows.
  4. Close Chrome and open On the Box from the app drawer, not from a
     home-screen icon. No address bar should show.
  5. Open Settings, then Apps. On the Box should be listed, with an
     Uninstall button. If it is not listed, Chrome made a shortcut.
  6. Open the app once with the internet on, then turn on airplane mode
     and open it again. The page and its cards should still show.
  7. Tap Español, close the app and open it again. It should still be in
     Spanish.
  8. If you also have the download: open on-the-box.html from Downloads.
     The Install button should be gone, and one line should send you to
     the live address instead. Spanish says the same.

Home-screen shortcut (when installing isn't available)
------------------------------------------------------
Some phones only make a shortcut rather than an installed app: the icon opens
the site in the browser, with the address bar showing. It still works, still
updates itself, and still keeps an offline copy once the page has been opened.

Android (Chrome)
  1. Open the same address in Chrome.
  2. Tap the three-dot menu at the top right, then Add to Home screen.
  3. Name it "On the Box" and save.
  4. Open it from the icon; it loads in a browser tab.

  On Edge: menu, then "Add to phone", then "Add to Home screen". On Samsung
  Internet: menu, then "Add page to", then "Home screen". Open the address in
  the browser itself, not in a private tab and not from a link inside another
  app.

iPhone and iPad (Safari)
  Tap Share, then "Add to Home Screen", then Add. It usually opens full
  screen; on a few devices it opens with a bar instead.

What a shortcut doesn't give you: an entry in Settings > Apps, a place in the
app drawer, its own window, or the full-screen look. To remove it, long-press
the icon and delete it. Nothing is left behind on the phone.

A copy opened straight from the folder (no install)
  It shows the full page, but can't be installed: no home-screen icon, no app
  drawer entry, and no offline copy. Install from the live address instead.

Languages
---------
English and Spanish, switched with the EN / ES buttons at the top. Titles,
channel names and channel positions stay as they are in the UK listings;
everything else is translated, including the free-service cards.

What's on the page
------------------
- 356 catalogue titles (films, series, kids' TV, anime, classics) with the
  UK service that has them and a link to justwatch.com/uk to check.
- Subscription cards for 14 services with current UK "from" prices.
- 16 free services: BBC iPlayer, ITVX, Channel 4, 5, U, Freeview, Freely,
  Tubi, Pluto TV, CBS on Pluto TV, Plex, Samsung TV Plus, Rakuten TV,
  STV Player, S4C Clic and BFI Player.
- 237 live channel rows, including Freeview, Sky, Glass/Stream, Virgin and
  Freesat numbers, plus a live TV guide section.
- Music and music-video rows, and what each channel plays.
- A downloads section explaining which services let you save programmes
  offline and on what devices.
- Parental-control pointers, plus an install-as-app button that asks the
  browser to install where it can and otherwise shows instructions for your
  device.

Accuracy notes
--------------
Prices and channel numbers were checked in December 2026 against the
services' own websites and published channel lists. Availability moves
around constantly — that's why every card links out to the service or to
JustWatch, which is the live source of truth. Free catalogues in particular
rotate monthly.

No streams are hosted here and nothing dodgy is linked: every link points at
a licensed British service or a broadcaster.

Updates
-------
December 2026
- Added Pluto TV to the Live TV tab, in both languages: pluto.tv — 100s of free
  live channels, plus films and series on demand, with adverts. Free, and no
  account is needed to watch; a free account only saves favourites. Owned by
  Paramount. On the web at pluto.tv, phones, tablets, smart TVs, Fire TV, Roku,
  Apple TV, Chromecast, PlayStation, Xbox and computers, with an Android app
  on Google Play. Not a broadcast channel, so it has no Freeview or Sky number.
  Checked 21 December 2026. The printable live TV guides, in both languages
  and both sizes, now include it too; the zip is rebuilt with the new page and
  guides.
- Added Plex to the Live TV tab, in both languages: plex.tv — free films, TV
  series and 600+ live channels, with adverts. Free, but it asks for a free
  Plex account. On the web at watch.plex.tv, phones, tablets, smart TVs, Fire
  TV, Roku, Apple TV, Chromecast, PlayStation, Xbox and computers, with an
  Android app on Google Play. Not a broadcast channel, so it has no Freeview
  or Sky number. Checked 21 December 2026. The printable live TV guides, in
  both languages and both sizes, now include it too; the zip is rebuilt with
  the new page and guides.
- Checked every link on the site again, in English and Spanish, on 21 December
  2026: 2,969 links in each language. All work. Retro Drive-In is back:
  retrodrive-in.com answered again after being down earlier the same day, so
  its row and the guides now say it was briefly down and came back. Both
  languages are updated. The printable live TV guides, in both languages and
  both sizes, carry a checked date of 21 December 2026; the zip is rebuilt
  with the new page and guides.
- Added Famelack (was TV Garden) to the Live TV tab, in both languages:
  famelack.com, the free live TV site that used to be called TV Garden
  (tv.garden now redirects here). It lists live channels from around the
  world, including UK channels, plus online radio and live webcams, by country
  or on a globe you can spin. Free, with no account, no sign-up and no ads.
  It links to public streams from broadcasters and the IPTV-org list and does
  not host the videos itself, so some channels may not play in the UK. It is
  a website and an official Android app on Google Play, not a broadcast
  channel, so it has no Freeview or Sky number. Checked 21 December 2026. The
  printable live TV guides, in both languages and both sizes, now include it
  too; the zip is rebuilt with the new page and guides.
- Checked every link on the site in English and Spanish on 21 December 2026:
  2,967 links in each language. One link was broken and is fixed: Movy has
  moved from movy.sx to movy.sc, so the Movy row, its watch link and the
  guides now say movy.sc. Retro Drive-In is marked as down: retrodrive-in.com
  did not answer when checked on 21 December 2026, so its row and the guides
  say so. Both languages are updated. The printable live TV guides, in both
  languages and both sizes, now carry a checked date of 21 December 2026; the
  zip is rebuilt with the new page and guides.
- Warhammer TV note updated in both languages: warhammertv.com now works
  (checked 20 December 2026), so the note no longer says the site is down.
  The printable live TV guides, in both languages and both sizes, now carry a
  checked date of 20 December 2026; the zip is rebuilt with the new page and
  guides.
- Added Alien Nation by DUST to the Live TV tab, in both languages: the free
  24/7 sci-fi channel from DUST on Tubi — UFO sightings, alien mysteries,
  documentaries, investigative series and the best of sci-fi. It is free with
  adverts, with no subscription and no account needed to watch, on the web at
  tubitv.com and in the Tubi app. It is not a broadcast channel, so it has no
  Freeview or Sky number. Checked 19 December 2026. The printable live TV
  guides, in both languages and both sizes, now include it too; the zip is
  rebuilt with the new page and guides.
- Added American Horrors to the Live TV tab, in both languages:
  americanhorrors.net, a free 24/7 horror channel with uncut, uncensored films
  and shows — VHS-era horror, cult features, short films, music videos,
  trailers and original series. It may include strong gore and language. Free
  on the website and on the American Horrors Roku app (add AMHOR); no
  subscription. It is not a broadcast channel, so it has no Freeview or Sky
  number. Checked 19 December 2026. The printable live TV guides, in both
  languages and both sizes, now include it too; the zip is rebuilt with the
  new page and guides.
- Added The Monster Channel to the Live TV tab, in both languages:
  themonsterchannel.com, a free 24/7 streaming channel of horror, sci-fi and
  retro programming — classic horror films, creature features, retro TV,
  trailers and horror hosts. The weekly schedule on the site uses US Eastern
  times. It plays free on the website and on The Monster Channel Roku app. It
  is not a broadcast channel, so it has no Freeview or Sky number. Checked
  19 December 2026. The printable live TV guides, in both languages and both
  sizes, now include it too; the zip is rebuilt with the new page and guides.
- Added FLINTS TV to the Live TV tab, in both languages: flintstv.com, an
  independent internet TV network with 59 free channels on a shared round-the-
  clock schedule — classic series, cult films, old adverts, music, sports,
  news and odd finds from the Internet Archive and other open sources. Free,
  with no adverts, on the website and through a free Android APK for Android
  TV, Google TV, Android boxes and Fire TV; smart TVs and Fire Sticks are not
  yet confirmed. It is not a broadcast channel, so it has no Freeview or Sky
  number. Checked 19 December 2026. The printable live TV guides, in both
  languages and both sizes, now include it too; the zip is rebuilt with the
  new page and guides.
- New separate 18+ tab at the top of the page, in both languages, for the
  adult channels, adult websites and the 18+ TV guide. The adult channels and
  adult sites are split into two lists, and the 18+ TV guide cards and their
  printable PDF links sit below them. Adult rows no longer appear in the main
  Live TV channel list or in general search results. Checked 18 December 2026.
  The zip is rebuilt with the new page.
- The 18+ adult TV guide is now part of the main printable guides and PDFs in
  both languages: live-tv-guide.html / -es.html, live-tv-guide.pdf / -es.pdf
  and live-tv-guide-phone.pdf / -es.pdf. The new last section has the 18+
  warning and the five adult channel cards with channel numbers, notes and
  links to their sites and listings. Checked 18 December 2026. The separate
  adult-tv-guide.pdf / -es.pdf files stay too. The zip is rebuilt with the
  updated guides and page.
- New printable 18+ adult TV guide PDFs in English and Spanish:
  adult-tv-guide.pdf and adult-tv-guide-es.pdf. They list the five adult
  channel cards on Sky, Freeview and Freely, with channel numbers, notes and
  links to their sites and listings, under an 18+ warning. Checked 18 December
  2026. The PDFs are linked from the 18+ TV guide section, the Printable
  guides section and the download links list. The zip is rebuilt with the new
  PDFs and page.
- Eight more 18+ adult sites join the live list, in both languages and under
  the same 18+ warning: Vixen, Tushy, Blacked, Deeper, SexArt and Nubiles
  (paid porn studio sites), MyFreeCams (a free live webcam site) and
  Clips4Sale (paid clips from creators). Each row says what the site is and
  how it opens in the UK, checked 18 December 2026. The live list now has 54
  adult rows. The printable guides and the zip are rebuilt from the same list.
- New 18+ TV guide section in Live TV, in both languages, under its own 18+
  warning: five cards cover the adult channels on Sky, Freeview and Freely
  (Television X, Adult Channel, Babes & Brazzers, TVX 40+, XXX Girl Girl,
  Xpanded TV, Babestation and SmileTV3), with channel numbers, notes and links
  to their sites and the Sky or Freeview guide. Checked 18 December 2026. No
  channel row changed, so the printable live TV guides and their PDFs are
  unchanged; the zip is rebuilt with the new page.
- Eight more 18+ adult sites join the live list, in both languages and under the
  same 18+ warning: Flirt4Free, ImLive, XLoveCam and SkyPrivate (live webcam
  sites), and Twistys, Digital Playground, Naughty America and TeamSkeet (paid
  porn studio sites). Each row says what the site is and how it opens in the
  UK, checked 18 December 2026. The live list now has 46 adult rows. The
  printable guides and the zip are rebuilt from the same list.
- Eight more adult sites join the live list, in both languages and under the
  same 18+ warning: LiveJasmin, BongaCams and CamSoda (live webcam sites),
  ManyVids (paid videos and subscriptions from creators), and the paid studios
  Reality Kings, Mofos, Babes and FakeHub. Each row says what the site is and
  how it opens in the UK, checked 18 December 2026. The live list now has 38
  adult rows. The printable guides and the zip are rebuilt from the same list.
- Two more XVideos category links join the adult rows in Live TV, in both
  languages: XVideos: Vintage and XVideos: Retro. Each opens the matching tag
  page on XVideos (xvideos.com/tags/vintage and /tags/retro), marked as a site
  and not a channel, with no live broadcast and the UK age check. Checked
  18 December 2026. The live list now has 30 adult rows. The printable guides
  and the zip are rebuilt from the same list.
- Two XVideos category links join the adult rows in Live TV, in both languages:
  XVideos: Old and XVideos: VCR. Each opens the matching tag page on XVideos
  (xvideos.com/tags/old and /tags/vcr), marked as a site and not a channel,
  with no live broadcast and the UK age check. Checked 18 December 2026. The
  live list now has 28 adult rows. The printable guides and the zip are
  rebuilt from the same list.
- Added Board Game Arena TV to the Live TV tab, in the board games group, in
  both languages. It links to Board Game Arena's own live channel on Twitch:
  shows, how-to-play sessions and tournaments, free and with no account.
  Checked 18 December 2026. The printable live TV guides, in both languages
  and both sizes, now include it too.
- Added another 35 free-to-watch titles on JustWatch UK on 17 December 2026,
  in both languages: 15 films and 20 series. Each free service was checked on
  JustWatch UK for that title:
  - Fall (2022): BBC iPlayer.
  - Licorice Pizza (2021): BBC iPlayer.
  - The Mauritanian (2021): BBC iPlayer.
  - An Inspector Calls (2015): BBC iPlayer.
  - Kingsman: The Secret Service (2014): Channel 4.
  - American Gangster (2007): Channel 4.
  - The Bourne Ultimatum (2007): Channel 4.
  - 127 Hours (2010): Channel 4.
  - Borat: Cultural Learnings of America for Make Benefit Glorious Nation of Kazakhstan (2006): ITVX.
  - Lincoln (2012): ITVX.
  - Live Free or Die Hard (2007): ITVX.
  - The Book of Eli (2010): ITVX.
  - Ghost World (2001): Plex, Prime Video Free.
  - The Guest (2014): Plex, Prime Video Free.
  - One-Eyed Jacks (1961): 5, Plex, Pluto TV, YouTube.
  - Amandaland (2025): BBC iPlayer.
  - The Split Up (2026): BBC iPlayer.
  - Race Across the World (2019): BBC iPlayer.
  - Our Friends in the North (1996): BBC iPlayer.
  - The Goes Wrong Show (2019): BBC iPlayer.
  - QI XL (2009): BBC iPlayer, Channel 4, U.
  - Revenge (2011): Channel 4.
  - The Goldbergs (2013): Channel 4.
  - Ally McBeal (1997): Channel 4.
  - American Crime Story (2016): Channel 4.
  - Hap and Leonard (2016): 5, ITVX, Tubi.
  - Lodge 49 (2018): 5, ITVX.
  - Creepshow (2019): 5, ITVX, Tubi.
  - Hell on Wheels (2011): Tubi, Prime Video Free.
  - Medici: Masters of Florence (2016): Tubi, Prime Video Free.
  - Robin Hood (2006): BBC iPlayer, Tubi, Prime Video Free.
  - MythBusters (2003): Tubi, Prime Video Free.
  - The Simple Life (2003): BBC iPlayer, Pluto TV, Prime Video Free.
  - Riot Women (2025): BBC iPlayer.
  - Corner Gas (2004): Plex, Pluto TV.
  The catalogue now holds 1326 titles, 816 of them free. The free-to-watch lists
  and their A4 PDFs are rebuilt in both languages: 816 titles, 278 films and 538
  series. No channel row changed, so the live guide and its PDFs are unchanged.
  The zip is rebuilt with the new page, free lists, PDFs and READMEs.
- Checked all 517 titles that showed no free service against JustWatch UK on
  17 December 2026, in both languages, including the titles without a JustWatch
  UK page. 8 titles now show a free service, so I added it:
  - The Trip (2010): BBC iPlayer.
  - Something Special (2004): BBC iPlayer.
  - Naruto (2002): BBC iPlayer.
  - Bluey (2018): BBC iPlayer.
  - Psycho (1960): BBC iPlayer.
  - It's a Wonderful Life (1946): ITVX.
  - Battlestar Galactica (2004): ITVX.
  - Mad Men (2007): Prime Video Free.
  Dead to Me also showed BBC iPlayer on JustWatch UK, but the link goes to
  another BBC show, so it is unchanged. The catalogue still holds 1291 titles,
  now 781 of them free. The free-to-watch lists and their A4 PDFs are rebuilt in
  both languages: 781 titles, 263 films and 518 series. No channel row changed,
  so the live guide and its PDFs are unchanged. The zip is rebuilt with the new
  page, free lists, PDFs and READMEs.
- Added another 35 free-to-watch titles on JustWatch UK on 17 December 2026,
  in both languages: 15 films and 20 series. Each free service was checked on
  JustWatch UK for that title:
  - Stagecoach (1939): 5, Plex.
  - Mrs. Doubtfire (1993): Channel 4.
  - Reservoir Dogs (1992): ITVX.
  - Heathers (1989): ITVX.
  - 50 First Dates (2004): Channel 4.
  - The Bourne Supremacy (2004): Channel 4.
  - The Florida Project (2017): Channel 4.
  - The Help (2011): ITVX.
  - A Fistful of Dollars (1964): ITVX.
  - Jack Reacher (2012): ITVX.
  - 13 Going on 30 (2004): Tubi.
  - The Peanut Butter Falcon (2019): Tubi.
  - Mississippi Burning (1988): Prime Video Free, Tubi, YouTube.
  - The Butterfly Effect (2004): Plex, Prime Video Free.
  - The Road (2009): Plex, Prime Video Free.
  - This Is Going to Hurt (2022): BBC iPlayer.
  - Blue Planet II (2017): BBC iPlayer.
  - Miranda (2009): BBC iPlayer.
  - The Split (2018): BBC iPlayer.
  - Cunk on Earth (2022): BBC iPlayer.
  - A Good Girl's Guide to Murder (2024): BBC iPlayer.
  - Scooby-Doo! Mystery Incorporated (2010): BBC iPlayer.
  - Snowfall (2017): BBC iPlayer.
  - Say Nothing (2024): Channel 4.
  - McMafia (2018): BBC iPlayer, Channel 4.
  - War and Peace (2016): Channel 4.
  - Fresh Meat (2011): Channel 4, Prime Video Free.
  - Everybody Loves Raymond (1996): Channel 4.
  - How to Get Away with Murder (2014): Channel 4.
  - Scandal (2012): ITVX.
  - Dawson's Creek (1998): ITVX.
  - One Tree Hill (2003): ITVX.
  - Keeping Faith (2017): BBC iPlayer, 5.
  - The Lost Symbol (2021): 5.
  - Z Nation (2014): Plex, Tubi, Prime Video Free.
  The catalogue now holds 1291 titles, 773 of them free. The free-to-watch
  lists and their A4 PDFs are rebuilt in both languages: 773 titles, 261 films
  and 512 series. The VCR movies tab still lists 235 films. No channel row
  changed, so the live guide and its PDFs are unchanged. The zip is rebuilt
  with the new page, free lists, PDFs and READMEs.
- Checked the six titles that have no JustWatch UK page on BBC iPlayer, Channel 4
  and ITVX on 17 December 2026, in both languages. The Fall and Rise of Reginald
  Perrin is on BBC iPlayer, and the catalogue already shows it. A Flintstone
  Christmas, The Pink Panther in: A Pink Christmas, A Garfield Christmas, A
  Muppet Family Christmas and Hop on Pop are not on BBC iPlayer, Channel 4 or
  ITVX, and the catalogue shows no free service for them. Nothing was wrong, so
  no title changed. The catalogue still holds 1256 titles, 738 of them free. The
  free-to-watch lists, their PDFs, the live guide and channel rows are unchanged.
  The zip is rebuilt with the new READMEs.
- Added another 35 free-to-watch titles on JustWatch UK on 16 December 2026,
  in both languages: 15 films and 20 series. Each free service was checked on
  JustWatch UK for that title:
  - Thief (1981): Tubi.
  - Silent Night (2021): Tubi.
  - The Endless (2017): Tubi.
  - Draft Day (2014): Plex.
  - The Man from Earth (2007): Plex, Tubi.
  - The Girl Next Door (2004): Plex.
  - Let Me In (2010): Pluto TV.
  - A Dark Song (2016): Plex.
  - Tangerine (2015): Plex, Prime Video Free.
  - Dog Soldiers (2002): Pluto TV.
  - Arlington Road (1999): Pluto TV, Prime Video Free.
  - Pandorum (2009): Plex, Pluto TV, Prime Video Free.
  - Black Sabbath (1963): Plex, Pluto TV.
  - But I'm a Cheerleader (1999): Pluto TV, Prime Video Free.
  - Carnival of Souls (1962): Pluto TV, Plex, Tubi, YouTube.
  - Air Crash Investigation (2003): Plex, Tubi.
  - Anthony Bourdain: Parts Unknown (2013): Pluto TV, Tubi, Prime Video Free.
  - Being Human (2009): BBC iPlayer, ITVX, Tubi, Prime Video Free.
  - Wayne (2019): Tubi.
  - The Librarians (2014): Tubi.
  - Frank Herbert's Children of Dune (2003): Plex.
  - Dark Matter (2015): Pluto TV, Prime Video Free.
  - Andromeda (2000): Plex, Pluto TV, Prime Video Free.
  - A Moody Christmas (2012): Pluto TV.
  - The Beverly Hillbillies (1962): Plex, Pluto TV.
  - The Oval (2019): 5, Pluto TV.
  - Most Haunted (2002): Plex, Pluto TV, Tubi.
  - Celebrity Race Across the World (2023): BBC iPlayer.
  - Wild Cards (2024): 5.
  - Ben & Holly's Little Kingdom (2009): 5.
  - Walker (2021): 5.
  - Law & Order: Organized Crime (2021): 5.
  - Law & Order: Criminal Intent (2001): 5.
  - A Million Little Things (2018): 5.
  - The Son (2017): 5, ITVX, Tubi.
  The catalogue now holds 1256 titles, 738 of them free. The free-to-watch
  lists and their A4 PDFs are rebuilt in both languages: 738 titles, 246 films
  and 492 series. The VCR movies tab still lists 235 films. No channel row
  changed, so the live guide and its PDFs are unchanged. The zip is rebuilt
  with the new page, free lists, PDFs and READMEs.
- Checked all 704 titles that showed a free service against JustWatch UK on
  16 December 2026, in both languages. 697 titles were checked on a JustWatch
  UK page; 7 have no page and are unchanged: POP, Tiny Pop, POP UP, Ketchup TV,
  Ketchup Too, CBBC / CBeebies and Mastermind (1972). One title was wrong:
  Something Special (2004) showed BBC iPlayer, but JustWatch UK says it has no
  free streaming option, so BBC iPlayer was removed. All other free services
  were right. The catalogue still holds 1221 titles, now 703 of them free. The
  free-to-watch lists and their A4 PDFs are rebuilt in both languages: 703
  titles, 231 films and 472 series. No channel row changed, so the live guide
  and its PDFs are unchanged. The zip is rebuilt with the new page, free lists,
  PDFs and READMEs.
- Added A4 PDF versions of both printable free-to-watch lists on 16 December
  2026, in both languages: free-to-watch.pdf (English) and free-to-watch-es.pdf
  (Spanish). Each lists all 704 free titles, 231 films and 473 series, and runs
  to 19 A4 pages. The "Download links to share" part of the page links both
  PDFs, in both languages. The zip is rebuilt with the new PDFs, page and
  READMEs. No catalogue entry or channel row changed, so the free-to-watch HTML
  lists, live guide and its PDFs are unchanged.
- Checked all 238 old films in the VCR movies tab on JustWatch UK on 16 December
  2026, in both languages. 231 films have a JustWatch UK page; 7 have no page
  and are unchanged: A Flintstone Christmas, The Pink Panther in: A Pink
  Christmas, A Garfield Christmas, A Muppet Family Christmas, Hop on Pop,
  Horton Hears a Who! (1970), Where the Red Fern Grows (1974). All free
  services were already right. Fixed paid services on 37 films: added missing
  services (for example, The Apartment: MUBI; Rocky: HBO Max, NOW (Sky
  Cinema); 2001: A Space Odyssey: Prime Video; Hellraiser: Shudder; Once Upon
  a Time in America: HBO Max, NOW (Sky Cinema); Trading Places: NOW (Sky
  Cinema), Paramount+; Willow: Disney+; Dracula (1958): Prime Video) and
  removed Prime Video where it is no longer on JustWatch UK (The Terminator,
  Old Yeller, Yogi's First Christmas, Scooby-Doo Meets the Boo Brothers,
  Scooby-Doo and the Ghoul School, Scooby-Doo and the Reluctant Werewolf).
  Fixed rent/buy labels on 148 films: 12 said "To rent only" but are also to
  buy, and 136 had no rent/buy label; all now match JustWatch UK. Existing
  Apple TV Store and Rakuten TV chips were already right and are unchanged; no
  new store chips were added. The catalogue still holds 1221 titles, 704 free;
  the VCR tab still lists 238 films. No free service changed, so the
  free-to-watch lists are unchanged (704 titles). No channel row changed, so
  the live guide and its PDFs are unchanged. The zip is rebuilt with the new
  page and READMEs.
- Added another 35 free-to-watch titles on JustWatch UK on 16 December 2026,
  in both languages: 15 films and 20 series. Each free service was checked on
  JustWatch UK for that title:
  - Ring (1998): Prime Video Free, YouTube.
  - Host (2020): ITVX.
  - Before the Devil Knows You're Dead (2007): Plex, Prime Video Free.
  - A Christmas Carol Goes Wrong (2017): BBC iPlayer.
  - Pusher (1996): Prime Video Free, Tubi.
  - The Whole Nine Yards (2000): ITVX.
  - Insomnia (2002): BBC iPlayer.
  - The Blair Witch Project (1999): YouTube.
  - Inside Man (2006): Tubi.
  - Indiana Jones and the Dial of Destiny (2023): ITVX.
  - Lars and the Real Girl (2007): YouTube.
  - 21 Jump Street (2012): Prime Video Free.
  - Father Christmas (1991): Channel 4.
  - Terrifier 3 (2024): Tubi.
  - The Night Before (2015): Tubi.
  - This City Is Ours (2025): BBC iPlayer.
  - Cunk on Cinema (2026): BBC iPlayer.
  - Return to Paradise (2024): BBC iPlayer.
  - The Celebrity Traitors (2025): BBC iPlayer.
  - The War Between the Land and the Sea (2025): BBC iPlayer.
  - The Outlaws (2021): BBC iPlayer.
  - Kidnap and Ransom (2011): ITVX, Tubi.
  - Mistletoe Murders (2024): ITVX.
  - Love/Hate (2010): ITVX.
  - Nashville (2012): ITVX.
  - A Friend of the Family (2022): Channel 4.
  - Signora Volpe (2022): Channel 4, U.
  - Kitchen Nightmares (2007): Channel 4.
  - Garth Marenghi's Darkplace (2004): Channel 4.
  - The Revenge Club (2025): 5.
  - Madam Secretary (2014): 5.
  - Frank Herbert's Dune (2000): Pluto TV, Prime Video Free.
  - RuPaul's Drag Race UK (2019): BBC iPlayer.
  - The Little Drummer Girl (2018): BBC iPlayer.
  - The Undeclared War (2022): Channel 4.
  The catalogue now holds 1221 titles, 704 of them free. The free-to-watch
  lists are rebuilt in both languages: 704 titles, 231 films and 473 series,
  across 10 free services. The VCR movies tab still lists 235 films. No channel
  row changed, so the live guide and its PDFs are unchanged. The zip is rebuilt
  with the new page, READMEs and free-to-watch lists.
- Checked the two printable free-to-watch lists on A4 and on a phone screen
  on 16 December 2026, in both languages. The lists now hold 669 titles, not
  632, because 35 titles were added earlier on 16 December. Both lists fit A4
  in 18 pages, and both fit phone screens down to 320 pixels wide with no
  sideways scroll or cut rows. Fixed two titles that showed the year twice in
  the lists: The Wicker Man (2006) and Doctor Who (1963). The zip is rebuilt
  with the new free lists and READMEs. No catalogue entry or channel row
  changed.
- Added 35 free-to-watch titles on JustWatch UK on 16 December 2026, in both
  languages: 15 films and 20 series. Each free service was checked on
  JustWatch UK for that title:
  - Dune (1984): YouTube.
  - Hannah and Her Sisters (1986): Tubi, YouTube.
  - An American Tail (1986): YouTube.
  - Matilda (1996): ITVX.
  - Austin Powers: International Man of Mystery (1997): ITVX, Prime Video Free.
  - Memories of Murder (2003): ITVX.
  - The Fountain (2006): Plex, Tubi.
  - The Mist (2007): BBC iPlayer.
  - Triangle (2009): Pluto TV, Prime Video Free.
  - The Snowman and the Snowdog (2012): Channel 4.
  - Kubo and the Two Strings (2016): ITVX.
  - Hush (2016): Plex.
  - Terrifier (2018): Plex, Tubi.
  - MaXXXine (2024): Channel 4.
  - The Monkey (2025): BBC iPlayer.
  - The World at War (1973): Channel 4, U.
  - Criminal Minds (2005): Tubi.
  - The Vampire Diaries (2009): ITVX.
  - Pretty Little Liars (2010): BBC iPlayer.
  - The Borgias (2011): Channel 4.
  - Teen Wolf (2011): Prime Video Free.
  - Ray Donovan (2013): Channel 4.
  - Motherland (2017): BBC iPlayer.
  - Mandy (2019): BBC iPlayer, Channel 4, U.
  - The Act (2019): Channel 4.
  - Trying (2020): BBC iPlayer.
  - The Nevers (2021): ITVX.
  - The Offer (2022): ITVX.
  - Fellow Travelers (2023): Channel 4.
  - The Count of Monte Cristo (2025): U.
  - The Crow Girl (2025): 5.
  - The Forsytes (2025): 5.
  - The Hunting Wives (2025): ITVX.
  - The Rainmaker (2025): ITVX.
  - Lord of the Flies (2026): BBC iPlayer.
  The catalogue now holds 1186 titles, 669 of them free. The free-to-watch
  lists are rebuilt in both languages: 669 titles, 216 films and 453 series,
  across 10 free services. The VCR movies tab still lists 235 films. No channel
  row changed, so the live guide and its PDFs are unchanged. The zip is rebuilt
  with the new page, READMEs and free-to-watch lists.
- Checked the titles that have no JustWatch UK page on BBC iPlayer, Channel 4
  and ITVX on 16 December 2026, in both languages. Two titles are on BBC
  iPlayer, so I added it:
  - The Fall and Rise of Reginald Perrin: BBC iPlayer. Series 1 can be
    watched on BBC iPlayer now. JustWatch UK lists the show with BBC iPlayer,
    but not as a free offer, so the earlier JustWatch check removed it.
  - Something Special: BBC iPlayer. The CBeebies series can be watched on BBC
    iPlayer now.
  A Flintstone Christmas, The Pink Panther in: A Pink Christmas, A Garfield
  Christmas, A Muppet Family Christmas and Hop on Pop are not on BBC iPlayer,
  Channel 4 or ITVX. Where the Red Fern Grows (1974) and Dragon Ball Z (1989)
  are not on them either. The catalogue still holds 1151 titles, now 634 of
  them free. The free-to-watch lists are rebuilt in both languages: 634
  titles, 201 films and 433 series, across 10 free services. The VCR movies
  tab still lists 235 films. No channel row changed, so the live guide and
  its PDFs are unchanged. The zip is rebuilt with the new page, READMEs and
  free-to-watch lists.
- Checked all 640 titles that showed a free service against JustWatch UK on
  16 December 2026, in both languages. 10 titles no longer have that free
  service, so I removed it:
  - Better Call Saul: Plex.
  - Naruto: BBC iPlayer.
  - Bluey: BBC iPlayer.
  - Battlestar Galactica: ITVX.
  - Seinfeld: Plex.
  - The Fall and Rise of Reginald Perrin: BBC iPlayer.
  - The Hunger Games: The Ballad of Songbirds & Snakes: BBC iPlayer.
  - The Trip: BBC iPlayer.
  - Top Gear: Plex.
  - Kim's Convenience: Plex.
  The catalogue still holds 1151 titles, now 632 of them free. The free-to-watch
  lists are rebuilt in both languages: 632 titles, 201 films and 431 series,
  across 10 free services. The VCR movies tab still lists 235 films. No channel
  row changed, so the live guide and its PDFs are unchanged. The zip is rebuilt
  with the new page, READMEs and free-to-watch lists.
- Checked all 640 titles that already showed a free service against JustWatch
  UK on 16 December 2026, in both languages. 27 titles are free on another
  free service too, so I added the missing services to their cards:
  - Mortimer & Whitehouse: Gone Fishing: U.
  - EastEnders: U, Channel 4.
  - Gosford Park: Prime Video Free.
  - The Eagle Has Landed: BBC iPlayer.
  - Would I Lie to You?: U.
  - QI: U.
  - Halloween: BBC iPlayer.
  - Bob the Builder: BBC iPlayer.
  - Grizzy and the Lemmings: ITVX.
  - SpongeBob SquarePants: 5.
  - Yes Minister: U.
  - Drive: Prime Video Free.
  - Benidorm: Prime Video Free.
  - The Wild Geese: Prime Video Free.
  - Silent Witness: U.
  - Taskmaster: U.
  - Skins: Prime Video Free, Pluto TV.
  - Kes: YouTube.
  - Night of the Living Dead: Prime Video Free.
  - Midnight Cowboy: Prime Video Free.
  - Blue Lights: U.
  - Trading Places: YouTube.
  - Labyrinth: Prime Video Free, Pluto TV, YouTube.
  - The IT Crowd: Prime Video Free.
  - Annie Hall: YouTube.
  - Bagpuss: Prime Video Free.
  - The Clangers: BBC iPlayer.
  The catalogue still holds 1151 titles, 640 of them free. The free-to-watch
  lists are rebuilt in both languages with the extra services: 640 titles,
  202 films and 438 series, across 10 free services. The VCR movies tab still
  lists 235 films. No channel row changed, so the live guide and its PDFs are
  unchanged. The zip is rebuilt with the new page, READMEs and free-to-watch
  lists.
- Checked all 511 titles that showed no free service against JustWatch UK on
  16 December 2026, in both languages. One was wrong: The Bourne Identity
  (2002) is free with adverts on Channel 4. Added Channel 4 to its card, so
  it shows in English and Spanish. The catalogue still holds 1151 titles,
  now 640 of them free. The free-to-watch lists are rebuilt in both
  languages: 640 titles, 202 films and 438 series, across 10 free services.
  The VCR movies tab still lists 235 films. No channel row changed, so the
  live guide and its PDFs are unchanged. The zip is rebuilt with the new page,
  READMEs and free-to-watch lists.
- 35 more old films from before 1990 join the VCR movies tab, in both
  languages. Every UK service was checked on JustWatch UK on 16 December
  2026:
  - Metropolis (1927): Prime Video, BFI Player; to rent or buy on Apple TV Store.
  - The Shop Around the Corner (1940): Apple TV Store, to rent or buy.
  - Citizen Kane (1941): BBC iPlayer, Tubi, BFI Player; to buy on Apple TV Store.
  - Meet Me in St. Louis (1944): Apple TV Store, to rent or buy.
  - Sunset Boulevard (1950): Apple TV Store, to rent or buy.
  - Godzilla (1954): Apple TV Store, to rent or buy.
  - Seven Samurai (1954): BFI Player; to rent or buy on Apple TV Store.
  - Rear Window (1954): Apple TV Store, to rent or buy.
  - The Seventh Seal (1957): BBC iPlayer, BFI Player; to rent or buy on Apple TV Store.
  - The Bridge on the River Kwai (1957): Apple TV Store, to rent or buy.
  - Dr. No (1962): Apple TV Store, to rent or buy.
  - To Kill a Mockingbird (1962): Apple TV Store, to rent or buy.
  - A Charlie Brown Christmas (1965): Apple TV, included with the subscription.
  - Oliver! (1968): Apple TV Store, to rent or buy.
  - Once Upon a Time in the West (1968): Apple TV Store, to rent or buy.
  - Scrooge (1970): Prime Video, Plex; to rent or buy on Apple TV Store.
  - A Clockwork Orange (1971): NOW (Sky Cinema); to rent or buy on Apple TV Store.
  - The Wicker Man (1973): Apple TV Store, to rent or buy.
  - Don't Look Now (1973): Apple TV Store, to rent or buy.
  - Black Christmas (1974): Tubi; to rent or buy on Apple TV Store.
  - Dog Day Afternoon (1975): NOW (Sky Cinema); to rent or buy on Apple TV Store.
  - The Man Who Would Be King (1975): Apple TV Store, to rent or buy.
  - Taxi Driver (1976): Apple TV Store, to rent or buy.
  - Close Encounters of the Third Kind (1977): BBC iPlayer; to rent or buy on Apple TV Store.
  - The Lord of the Rings (1978): Prime Video; to rent or buy on Apple TV Store.
  - Dawn of the Dead (1978): Apple TV Store, to rent or buy.
  - Life of Brian (1979): Apple TV Store, to rent or buy.
  - Rocky II (1979): Prime Video, HBO Max, NOW (Sky Cinema); to rent or buy on Apple TV Store.
  - The Fog (1980): NOW (Sky Cinema); to rent or buy on Apple TV Store.
  - First Blood (1982): Prime Video, Paramount+, NOW (Sky Cinema); to rent or buy on Apple TV Store.
  - Paris, Texas (1984): MUBI, BFI Player; to rent or buy on Apple TV Store.
  - Clue (1985): Paramount+; to rent or buy on Apple TV Store.
  - Brazil (1985): Prime Video; to rent or buy on Apple TV Store.
  - Rain Man (1988): Apple TV Store, to rent or buy.
  - My Neighbor Totoro (1988): Netflix, included with the subscription.
  The catalogue now holds 1151 titles, 639 of them free. The VCR movies tab
  now lists 235 films. The free-to-watch lists are rebuilt in both languages:
  639 titles, 201 films and 438 series, across 10 free services. No channel
  row changed, so the live guide and its PDFs are unchanged. The zip is
  rebuilt with the new page, READMEs and free-to-watch lists.
- Another 35 free-to-watch titles join the main catalogue, in both languages:
  10 films and 25 series. Every free service was checked on JustWatch UK on
  16 December 2026:
  Films:
  - Christmas with the Kranks (2004): Channel 4.
  - Office Christmas Party (2016): BBC iPlayer.
  - Fiddlin' (2019): Plex.
  - Youth (2015): Channel 4.
  - Enemy (2014): ITVX.
  - Fred Claus (2007): ITVX.
  - Sonic the Hedgehog 2 (2022): ITVX.
  - City of the Living Dead (1980): Plex.
  - [Rec] (2007): Prime Video Free.
  - Rare Exports: A Christmas Tale (2010): Prime Video Free.
  Series:
  - Anthony Bourdain: No Reservations (2005): Prime Video Free.
  - This Is Us (2016): Channel 4.
  - Hell's Kitchen (2005): Prime Video Free, Pluto TV, ITVX.
  - Kin (2021): BBC iPlayer.
  - Once Upon a Time (2011): ITVX.
  - Bones (2005): Channel 4.
  - Spartacus (2010): 5.
  - Rogue Heroes (2022): BBC iPlayer.
  - Orphan Black (2013): ITVX.
  - The Good Fight (2017): Channel 4, U.
  - Sons of Anarchy (2008): ITVX.
  - The Flash (2014): ITVX.
  - Cunk on Britain (2018): BBC iPlayer.
  - St. Denis Medical (2024): BBC iPlayer.
  - Homeland (2011): Channel 4.
  - NCIS: Los Angeles (2009): 5.
  - The O.C. (2003): ITVX.
  - Two and a Half Men (2003): ITVX.
  - The Tudors (2007): Channel 4.
  - Wolf Hall (2015): BBC iPlayer.
  - MasterChef: The Professionals (2008): Prime Video Free, BBC iPlayer, Tubi.
  - The Killing (2011): Channel 4.
  - Snowpiercer (2020): ITVX.
  - This Is England '86 (2010): Channel 4.
  - Blue Planet III (2026): BBC iPlayer.
  The catalogue now holds 1116 titles, 634 of them free. The free-to-watch
  lists are rebuilt in both languages: 634 titles, 196 films and 438 series,
  across 10 free services. The VCR movies tab now lists 200 films because
  City of the Living Dead (1980) is also in that tab. No channel row changed,
  so the live guide and its PDFs are unchanged. The zip is rebuilt with the
  new page, READMEs and free-to-watch lists.
- 35 more free-to-watch titles join the main catalogue, in both languages:
  17 films and 18 series. Every free service was checked on JustWatch UK on
  16 December 2026:
  Films:
  - Primer (2004): Prime Video Free, Pluto TV.
  - Love & Other Drugs (2010): Plex.
  - Nativity! (2009): BBC iPlayer.
  - The Snowman (1982): Channel 4.
  - Miracle on 34th Street (1994): Channel 4, Prime Video Free.
  - Happiest Season (2020): Channel 4.
  - Dungeons & Dragons: Honor Among Thieves (2023): BBC iPlayer.
  - The Great Escaper (2023): BBC iPlayer.
  - The Hunger Games: Mockingjay - Part 2 (2015): BBC iPlayer.
  - Harry Brown (2009): BBC iPlayer.
  - Little Women (2019): BBC iPlayer.
  - Daddy's Home 2 (2017): ITVX.
  - ParaNorman (2012): ITVX.
  - The Family Man (2000): Prime Video Free, Plex.
  - Casino (1995): ITVX.
  - Cabaret (1972): BBC iPlayer.
  - Ran (1985): BBC iPlayer.
  Series:
  - Fingersmith (2005): Prime Video Free.
  - Nathan for You (2013): Pluto TV.
  - People Just Do Nothing (2014): BBC iPlayer, Tubi, Prime Video Free.
  - Lioness (2023): ITVX.
  - Wentworth (2013): Prime Video Free, 5, Tubi.
  - Reacher (2022): Prime Video Free.
  - Dark Winds (2022): ITVX.
  - 9-1-1 (2018): ITVX.
  - The L Word (2004): Prime Video Free.
  - Clarkson's Farm (2021): Prime Video Free.
  - The Graham Norton Show (2007): Prime Video Free, BBC iPlayer.
  - SEAL Team (2017): Channel 4, U.
  - Family Guy (1999): ITVX.
  - Death Comes to Pemberley (2013): Prime Video Free.
  - Archer (2009): Prime Video Free.
  - PAW Patrol (2013): 5.
  - Suits (2011): Channel 4.
  - His Dark Materials (2019): BBC iPlayer.
  The catalogue now holds 1081 titles, 599 of them free. The free-to-watch
  lists are rebuilt in both languages: 599 titles, 186 films and 413 series,
  across 10 free services. The VCR movies tab now lists 199 films because
  The Snowman (1982), Cabaret (1972) and Ran (1985) are also in that tab. No
  channel row changed, so the live guide and its PDFs are unchanged. The zip
  is rebuilt with the new page, READMEs and free-to-watch lists.
- Phone check of the Hop on Pop card in the VCR movies tab: removed the extra
  full stop after the final exclamation mark in both languages. The card
  fits a phone screen at 390px and 320px, with no cut text or sideways
  overflow. The zip is rebuilt.
- New film in the main catalogue, in both languages: Chip 'n Dale: Rescue
  Rangers (2022). UK where to watch checked on JustWatch UK on 16 December
  2026: Disney+, included with the subscription. The catalogue now holds 1046
  titles, 564 of them free. The VCR movies tab is still 196 films. No channel
  row changed, so the live guide and its PDFs are the same as before. The
  free-to-watch lists are unchanged (564 titles) and the zip is rebuilt from
  the same files.
- New in the VCR movies tab: Hop on Pop (1989), the Dr. Seuss Beginner Book
  Video from Boared Buster Video. JustWatch UK has no streaming offer for it,
  checked on 16 December 2026. Both languages. The VCR movies tab now lists
  196 films and the catalogue 1045 titles. No channel row changed, so the live
  guide and its PDFs are the same as before. The free-to-watch lists are
  unchanged (564 titles) and the zip is rebuilt from the same files.
- Rebuilt the two printable free-to-watch lists from the current catalogue,
  in both languages: 564 titles, 169 films and 395 series, across 11 free
  services. Scooby Goes Hollywood (1979) and Scooby-Doo and the Ghoul School
  (1988) are both in as free on BBC iPlayer. Both lists still fit A4 (15
  pages) and a phone screen. The zip is rebuilt with the new lists.
- Phone cards in the VCR movies tab now show full descriptions. On a narrow
  phone (320px) the four-line limit cut off the Spanish text of A Muppet
  Family Christmas and Scooby-Doo and the Ghoul School, and older titles such
  as Old Yeller in English. On a phone the limit is gone, so every description
  shows in full; wider screens keep the level-card layout. Both languages.
- New live row: Ampchor, ampchor.com. An app for a Mac, Windows or Linux
  computer that turns your own films, shows and music into a private streaming
  service on your phone, tablet and TV. It is free at home on your own wifi,
  with no account, no ads and no tracking. Ampchor Pro is $49.50 once (usually
  $99), in US dollars, and adds watching away from home, sharing with family
  and friends and unlimited devices. AmpTV makes channels from your own films
  and shows and adds your own IPTV, so it makes no programmes of its own and
  has no Freeview or Sky number. Apps for iPhone, iPad, Apple TV, Android,
  Google TV, Android TV and Fire TV; Samsung and LG TV apps are coming soon.
  Checked on ampchor.com on 16 December 2026. Both languages. The live list now
  has 258 rows and the guides 258 channels: 6 pages for print in English, 7 in
  Spanish, 14 on a phone in English and 15 in Spanish. The guides, their PDFs
  and the zip are rebuilt from the same list.
- 33 old films, TV specials and TV films from Boared Buster Video join the VCR
  movies tab, in both languages. Where to watch each one in the UK, checked on
  JustWatch UK on 16 December 2026:
  - Mighty Joe Young (1949): Apple TV Store, to buy only.
  - Old Yeller (1957): Disney+, Prime Video and Apple TV Store; to rent or buy.
  - Chitty Chitty Bang Bang (1968): Apple TV Store, to rent or buy.
  - Horton Hears a Who! (1970): JustWatch UK has no page for the 1970 TV special.
  - Willy Wonka & the Chocolate Factory (1971): Netflix, HBO Max, Prime Video
    and NOW (Sky Cinema); to rent or buy.
  - Young Frankenstein (1974): no UK offer on JustWatch UK.
  - Where the Red Fern Grows (1974): JustWatch UK has no page for the 1974 film.
  - A Flintstone Christmas (1977): no UK offer on JustWatch UK.
  - Pete's Dragon (1977): Disney+; to rent or buy.
  - The Pink Panther in: A Pink Christmas (1978): no UK offer on JustWatch UK.
  - The Water Babies (1978): Plex, free; to rent or buy.
  - The Black Stallion (1979): Apple TV Store, to rent or buy.
  - Scooby Goes Hollywood (1979): BBC iPlayer, free, and NOW (Sky Cinema).
  - Yogi's First Christmas (1980): Prime Video and Apple TV Store; to rent or
    buy.
  - A Christmas Story (1983): Apple TV Store, to rent or buy.
  - Mr. Mom (1983): Tubi and YouTube, free; to rent or buy.
  - The NeverEnding Story (1984): HBO Max and NOW (Sky Cinema); to rent or buy.
  - A Garfield Christmas (1987): no UK offer on JustWatch UK.
  - A Muppet Family Christmas (1987): no UK offer on JustWatch UK.
  - Ernest Goes to Camp (1987): no UK offer on JustWatch UK.
  - Scooby-Doo Meets the Boo Brothers (1987): Prime Video and Apple TV Store;
    to rent or buy.
  - The Brave Little Toaster (1987): no UK offer on JustWatch UK.
  - The Monster Squad (1987): Prime Video; to rent or buy.
  - Three Men and a Baby (1987): Disney+; to rent or buy.
  - Scooby-Doo and the Ghoul School (1988): BBC iPlayer, free, and NOW (Sky
    Cinema); Prime Video, Apple TV Store and Rakuten TV, to rent or buy.
  - Scooby-Doo and the Reluctant Werewolf (1988): NOW (Sky Cinema), Prime
    Video and Apple TV Store; to rent or buy.
  - Who Framed Roger Rabbit (1988): Disney+; to rent or buy.
  - Young Guns (1988): Apple TV Store, to rent or buy.
  - All Dogs Go to Heaven (1989): Prime Video, Prime Video Free and Plex.
  - Back to the Future Part II (1989): Prime Video and NOW (Sky Cinema); to
    rent or buy.
  - Little Monsters (1989): Apple TV Store, to rent or buy.
  - Look Who's Talking (1989): NOW (Sky Cinema); to rent or buy.
  - Uncle Buck (1989): NOW (Sky Cinema); to rent or buy.
  The catalogue now holds 1044 titles, 564 of them free, and the VCR movies tab
  lists 195 films. No channel row changed, so the live guide and its PDFs are
  the same as before. The printable free-to-watch lists are rebuilt from the
  catalogue, and the zip is rebuilt from the same files.
- Boared Games TV card now gives the age of its tape store: of the 274 VCR
  movies in Boared Buster Video, 39 are from before 1990. Both languages,
  checked on 16 December 2026. The live list is still 257 rows, so the guides
  and PDFs are unchanged; the zip is rebuilt from the same files.
- Boared Games TV card updated in both languages: the site now has 109 retro
  cable channels and a tape store called Boared Buster Video, with 274 VCR
  movies in nine aisles (New Releases, Family, Classics, Cartoons, Comedy,
  Christmas, Drama, Sci-Fi and Horror). You rent a tape, rewind it yourself and
  it goes to your DVR; each tape plays the original Internet Archive upload.
  It is free and needs no account. Checked on 16 December 2026 against the
  site's own TV guide and store list. The row count is unchanged, so the
  guides and PDFs are unchanged; the zip is rebuilt from the same files.
- Live TV links: all 193 website and app links in the Live TV tab were checked
  in both languages on 16 December 2026. No dead addresses were found. Five
  buttons opened the wrong live stream and are now fixed: BBC Two opens BBC Two
  (not BBC One), BBC Four opens BBC Four (not BBC Three), CBeebies opens
  CBeebies (not CBBC), U&Drama opens U&Drama (not U&Dave), and Al Jazeera
  Arabic opens the Arabic live stream (not the English one). The guides are
  unchanged; the zip is rebuilt from the same files.
- VHS.bar row: the button now goes to vcr.bar, the working address for the
  3D VCR (vhs.bar no longer opens). The name and description still say
  VHS.bar, the site's own title. Checked on 15 December 2026: the room loads,
  the TV and VCR switch on, and a tape plays on the CRT. Both languages; the
  guides and the zip are rebuilt from the same list.
- New row: VHS.bar (vcr.bar), vhs.bar. A free 3D living room in the browser
  with a CRT television, a VCR and a shelf of 12 tapes: power the TV and the
  deck, put a tape in and watch it play, with snow and deck buttons. It is a
  nostalgia toy made by one person, not a film library. Free, with no account
  and no subscription. It is a website only, so it has no Freeview or Sky
  number; on a phone, turn it sideways for the best view. Both languages,
  checked on 15 December 2026. The live list now has 257 rows and the guides
  257 channels. The guides and the zip are rebuilt from the same list.
- Six more adult sites join the live list, in both languages and under the same
  18+ warning: Cam4, Streamate, Jerkmate, MyDirtyHobby, FrolicMe and OnlyFans.
  Each row says what the site is and how it opens in the UK, checked in
  December 2026. The live list now has 26 adult rows. The printable guides and
  the zip are rebuilt from the same list.
- Eight more adult sites join the live list, in both languages and under the
  same 18+ warning: xHamster, SpankBang, EPorner, RedTube, Tube8, Chaturbate,
  Stripchat and Brazzers. Each row says what the site is and how it opens in
  the UK, checked in December 2026. The live list now has 20 adult rows. The
  printable guides are rebuilt from the same list.
- Ten more 18-rated films join the Steamy shelf, each checked against the
  services and the BBFC: Passages (MUBI); The Voyeurs (Prime Video); Basic
  Instinct, Wild Things, Bound, Secretary, Sliver, Color of Night and Babygirl
  (Apple TV Store); and Last Tango in Paris (to rent). The catalogue now holds
  1011 titles, 559 of them free.
- Added 35 more free titles: 17 films and 18 series. Each free service was
  checked on JustWatch UK on 15 December 2026. Films: What Women Want (5,
  YouTube); Meet the Fockers (ITVX); How the Grinch Stole Christmas, Jingle
  All the Way (Channel 4); A Christmas Carol (Tubi, Plex); The Quiet American
  (Prime Video Free, Plex); Nativity 2: Danger in the Manger! (BBC iPlayer,
  Plex, YouTube); Birdman or (The Unexpected Virtue of Ignorance), Incendies
  (Plex); Margin Call (Tubi, Plex, Pluto TV); Coherence (Tubi, Plex); It
  Follows (ITVX, Plex); Glengarry Glen Ross (Tubi, Pluto TV, YouTube); The
  Birdcage (Prime Video Free, YouTube); O Brother, Where Art Thou? (YouTube);
  WarGames (Prime Video Free, YouTube); Monster (Tubi, ITVX). The series are
  Law & Order: Special Victims Unit, The Good Wife (5); Halt and Catch Fire
  (Tubi, ITVX, 5); Humans (Channel 4, Prime Video Free, 5); The Devil's Hour
  (ITVX, Prime Video Free); Star Trek: Strange New Worlds, Black Sails, The
  Staircase (ITVX); The Blacklist, Abbott Elementary (Channel 4); Toast of
  London (Channel 4, U); The Marlow Murder Club (Channel 4, U, BBC iPlayer);
  Shakespeare & Hathaway - Private Investigators (BBC iPlayer, U); North &
  South (U); Kim's Convenience (Pluto TV, Plex); Leverage, Rectify, Ash vs
  Evil Dead (Tubi). Both languages. The catalogue now holds 1001 titles, 559 of
  them free: 164 films and 395 series.
- JustWatch UK now lists free services for six more titles, so they are added:
  BBC iPlayer for Bluey, Octonauts, Postman Pat: Special Delivery Service and
  Peter Rabbit; BBC iPlayer and 5 for Fireman Sam; Tubi for Planet Earth. Bing,
  In the Night Garden, JoJo & Gran Gran and Dennis & Gnasher Unleashed! already
  showed BBC iPlayer, so they are unchanged. Checked on 15 December 2026. Both
  languages. The catalogue now holds 966 titles, 524 of them free: 147 films
  and 377 series.
- Checked all 549 entries that showed a free service on JustWatch UK. For 39 of
  them, JustWatch UK no longer lists that free service, so it was removed. Checked
  on 15 December 2026. Films: Poor Things, Pearl, Sexy Beast, Scarface, Attack the
  Block, Django Unchained (Channel 4); The Wolf of Wall Street, Hell or High
  Water, Scream, The Silence of the Lambs (BBC iPlayer); Harry Potter and the
  Philosopher's Stone, Harry Potter and the Deathly Hallows: Part 2, The Queen
  (ITVX); Cloverfield, Spotlight, A Beautiful Mind (YouTube); Dracula (Plex).
  Series: The Chase, The Wombles (ITVX); First Dates, Countryfile, Newsround,
  Blue Peter, Planet Earth, The Sixth Commandment, Steeltown Murders (BBC
  iPlayer; Steeltown Murders still has Channel 4 and U); I'm Alan Partridge (U);
  Go Jetters (CBeebies; it still has BBC iPlayer); Bluey, Octonauts, Bing, In the
  Night Garden, Teletubbies, Fireman Sam, Postman Pat: Special Delivery Service,
  Peter Rabbit, JoJo & Gran Gran, Bob the Builder, Dennis & Gnasher Unleashed!
  (YouTube; Teletubbies still has Plex and Prime Video Free). Both languages. The
  catalogue now holds 966 titles, 518 of them free: 147 films and 371 series.
  Mastermind was left alone because JustWatch UK has no page for the 1972 quiz.
- Another 35 free-to-watch titles were added: 17 films and 18 series. Each free
  service was checked on JustWatch UK on 15 December 2026. The films are The
  Hunger Games, Catching Fire, Mockingjay - Part 1 and The Ballad of Songbirds &
  Snakes, Planes, Trains and Automobiles (BBC iPlayer); Home Alone, Home Alone 2:
  Lost in New York, Arthur Christmas (Channel 4); Elf, Meet the Parents (ITVX);
  The Grinch (BBC iPlayer, ITVX); The Big Short (Plex); The King of Comedy
  (Tubi); Paths of Glory, The Night of the Hunter (Tubi, Prime Video Free,
  YouTube); Local Hero (Plex, Pluto TV); Spaceballs (YouTube). The series are
  Strike, Industry, Rome, The Trip, What We Do in the Shadows, Colin from
  Accounts (BBC iPlayer); Merlin (BBC iPlayer, Prime Video Free); The West Wing,
  Modern Family, The Good Doctor (Channel 4); Parks and Recreation, Elementary
  (Channel 4, U); Jonathan Creek (Channel 4, BBC iPlayer, U); All Creatures
  Great & Small, Blue Bloods (5); Mr. Bean (Prime Video Free, ITVX, Plex); Top
  Gear (BBC iPlayer, U, Tubi, Plex); Farscape (ITVX, Tubi, Plex, Pluto TV, Prime
  Video Free). Both languages. The catalogue now holds 966 titles, 549 of them
  free: 164 films and 385 series.
- The 92 remaining entries on subscription services were checked on JustWatch UK,
  and 4 of them are free, so they now show it. Checked on 15 December 2026. They
  are Red One (ITVX), Battlestar Galactica (ITVX), Better Call Saul (Plex) and
  Seinfeld (Plex). JustWatch lists the last two as Plex Live TV, the free live
  TV channels on Plex. Both languages. The catalogue now holds 931 titles, 514
  of them free: 147 films and 367 series. Every entry that showed no free service
  has now been checked on JustWatch UK.
- 35 entries that showed no free service are free on JustWatch UK, so they now
  show it. Checked on 15 December 2026. Films: Everything Everywhere All at Once
  (Channel 4); Past Lives, The Holiday, Last Christmas, The Wolf of Wall Street,
  The Substance, Scream, Shaun the Sheep Movie (BBC iPlayer); The Gruffalo, Room
  on the Broom, Stick Man, Zog, The Highway Rat, Superworm, Tiddler, The Snail and
  the Whale (BBC iPlayer); Barbie, Portrait of a Lady on Fire, Love Actually
  (ITVX); Roman Holiday, Forrest Gump, Cloverfield (YouTube); Unfaithful, Damage
  (Plex); Cruel Intentions (Tubi); How to Have Sex (Channel 4). Series: The
  Traitors (UK), Doctor Who (2005), Strictly Come Dancing, Interview with the
  Vampire, Deadly 60, Dodger (BBC iPlayer); Call the Midwife (BBC iPlayer, U);
  Gilmore Girls (5); Fallout (Prime Video Free). Both languages. The catalogue
  now holds 931 titles, 510 of them free: 146 films and 364 series.
- How the check was done: every entry that showed no service at all (48) and
  every entry that showed only rent/buy or Sky Cinema (93) was checked on
  JustWatch UK. Of the 313 entries on subscription services, 221 were checked.
  The other 92, mostly on Netflix, HBO Max and Disney+, still need a check.
- Another 35 free-to-watch titles were added: 4 films and 31 series. Each free
  service was checked on JustWatch UK on 15 December 2026. The films are The
  Colditz Story (BBC iPlayer), Carry On Sergeant (ITVX), Carry On Cleo (Tubi) and
  Dracula (Plex). The series are Grace, Angela Black, The Sister, A Confession,
  Professor T, The Larkins, Archie, Joan, Douglas Is Cancelled, Nolly, Tom Jones
  (ITVX); White House Farm (Channel 4, ITVX); Manhunt (ITVX, 5); The Reckoning,
  Boat Story, Ludwig (BBC iPlayer); Steeltown Murders (BBC iPlayer, Channel 4, U);
  Home, The Windsors, Year of the Rabbit, This Way Up, Big Mood, Don't Hug Me I'm
  Scared (Channel 4); Goodnight Sweetheart, George and Mildred, Dempsey and
  Makepeace, Boon (ITVX); Lovejoy, Bergerac (Channel 4, U); Topsy and Tim and
  Baby Jake (BBC iPlayer). Both languages. The catalogue now holds 931 titles,
  475 of them free: 120 films and 355 series.
- Raa Raa the Noisy Lion showed no service and now shows BBC iPlayer. Checked on
  JustWatch UK on 15 December 2026.
- Another 35 free-to-watch titles were added: 5 films and 30 series. Each free
  service was checked on JustWatch UK on 15 December 2026. The films are The Last
  Emperor (Tubi), The Dark Crystal (Prime Video Free, ITVX, Plex, Pluto TV,
  YouTube), Willow (ITVX), Erik the Viking (Prime Video Free) and Red Road (Plex).
  The series are Prime Suspect, The Street, Remember Me, The Tower, The Ipcress
  File, Stonehouse, Litvinenko, Malpractice, Payback, DI Ray, Ridley, McDonald &
  Dodds (ITVX); Ashes to Ashes, The Fall (BBC iPlayer, Prime Video Free); The Pact,
  Such Brave Girls (BBC iPlayer); Hotel Portofino, The Gathering, Queenie, Alice &
  Jack, Truelove, The Change, Everyone Else Burns (Channel 4); Victoria (ITVX, 5);
  All Creatures Great and Small, Our Yorkshire Farm, The Hotel Inspector (5);
  Waiting for God, Birds of a Feather (Channel 4, U); The Thin Blue Line (Prime
  Video Free, BBC iPlayer). Both languages. The catalogue now holds 896 titles,
  439 of them free: 116 films and 323 series.
- Another 35 free-to-watch titles were added: 2 films and 33 series. Each free
  service was checked on JustWatch UK on 15 December 2026. The films are The
  Fallen Idol (Plex) and The Family Way (Plex). The series are The Hour, The
  Mallorca Files, The Other One (Prime Video Free); Shakespeare & Hathaway, The
  Chelsea Detective, Mock the Week, Alma's Not Normal (U); Hope Street, Beyond
  Paradise, The Gold, Three Girls, Guilt, King Gary, Starstruck, Escape to the
  Country, Twirlywoos, Justin's House, Gigglebiz, Timmy Time, The Dumping Ground,
  So Awkward, Jamie Johnson, The Beaker Girls, Odd Squad, Art Ninja and The Next
  Step (BBC iPlayer); Des, The Pembrokeshire Murders, Little Boy Blue, Tipping
  Point (ITVX); 24 Hours in A&E, 8 Out of 10 Cats Does Countdown, Dead Pixels
  (Channel 4). Both languages. The catalogue now holds 861 titles, 404 of them
  free: 111 films and 293 series.
- Two films that showed no free service now show it: Alfie on YouTube and Jaws on
  BBC iPlayer. Both checked on JustWatch UK on 15 December 2026.
- 35 more free-to-watch titles were added: 5 films and 30 series. Each free
  service was checked on JustWatch UK on 15 December 2026. The new films are
  Prisoners, Capote, The Railway Children, Attack the Block and Scrapper. The new
  series are The Cleaner, Mum, Him & Her, Rev., Twenty Twelve, W1A, Staged, Not
  Going Out, Two Doors Down, Still Game, Last Tango in Halifax, Wallander,
  Hinterland, The Virtues, Father Brown, Sister Boniface Mysteries, Magpie
  Murders, Annika, The Sixth Commandment, The Long Shadow, Richard Osman's House
  of Games, Only Connect, The Great Pottery Throw Down, Homes Under the Hammer,
  The Supervet, The Adventures of Paddington, Supertato, Pip and Posy, Moon and
  Me and Alphablocks. Both languages. The catalogue now holds 826 titles, 367 of
  them free: 107 films and 260 series.
- 17 titles that showed no service now show the free service they have: Heat on
  Channel 4; Get Out, Brooklyn, Aftersun, The Thick of It, This Country, Happy
  Valley, Silent Witness, The Repair Shop, The Great British Sewing Bee, Vigil,
  I May Destroy You, Chuggington, Horrible Histories, The Worst Witch and Hetty
  Feather on BBC iPlayer; The Queen on ITVX. All checked on JustWatch UK on
  15 December 2026.
- The printable free-to-watch lists now fit A4 paper and a phone screen. On A4 the
  rows are a little tighter, so the list runs to 9 sheets instead of 10, and the
  notes at the end sit with the last rows instead of alone on a near-blank sheet.
  The margins are 14 mm on the sides and the top, 13 mm at the foot. On a phone
  the free service sits under each title, so no title is squeezed or cut off and
  the page no longer scrolls sideways. Both languages.
- The free-to-watch list can now be printed from the site itself. Two new files
  sit in guides/: free-to-watch.html in English and free-to-watch-es.html in
  Spanish. Each one lists all 315 free titles, 97 films and 218 series, with the
  free service for every title, and is made to print on A4. The "Download links
  to share" part of the page links both files, in both languages, so anyone can
  get them from the live page or from the zip. The zip now holds 34 files.
- 35 more free-to-watch titles were added: 14 films and 21 series. Each one
  plays free in the UK, with adverts or with the TV licence. The free services
  are BBC iPlayer, ITVX, Channel 4, 5, U, Plex, Pluto TV, YouTube and Prime
  Video Free. Each free service was checked on JustWatch UK on 15 December 2026.
  Both languages. The catalogue now holds 791 titles. No channel row changed, so
  the live list is still 242 rows and the guides and their PDFs are the same as
  before.
- 35 titles from the 2010s were added: 22 films and 13 series. Where each one
  plays in the UK was checked on JustWatch UK on 14 December 2026. Both
  languages. The catalogue now holds 756 titles. No channel row changed, so the
  live list is still 242 rows and the guides and their PDFs are the same as
  before.
- 35 free-to-watch titles were added: 8 films and 27 series. Each one plays free
  in the UK, either with adverts or with the TV licence. The free services are
  BBC iPlayer, ITVX, Channel 4, 5, U, Tubi, Plex and Pluto TV. Each free service
  was checked on JustWatch UK on 14 December 2026. Both languages. The
  catalogue now holds 721 titles. No channel row changed, so the live list is
  still 242 rows and the guides and their PDFs are the same as before.
- 35 titles from the 1960s and 1970s were added: 25 films and 10 series. Eleven
  of them are free to watch with adverts, on BBC iPlayer, ITVX, Channel 4, U,
  Tubi, Plex, Pluto TV or YouTube. The rest are on a subscription, or to rent or
  buy. Where each one plays in the UK was checked on JustWatch UK on 14 December
  2026. Both languages. The VCR movies tab now lists 124 films, and the
  catalogue 686 titles. No channel row changed, so the live list is still 242
  rows and the guides and their PDFs are the same as before.
- 35 titles from the 2020s were added: 27 films and 8 series. Eight of them are
  free to watch with adverts, on BBC iPlayer, ITVX or Channel 4. The rest are on
  a subscription, or to rent or buy. Where each one plays in the UK was checked
  on JustWatch UK on 14 December 2026. Both languages. The catalogue now holds
  651 titles. No channel row changed, so the live list is still 242 rows and the
  guides and their PDFs are the same as before.
- 35 titles from the 1980s were added: 25 films and 10 series. Fourteen of them
  are free to watch with adverts, on BBC iPlayer, ITVX, Channel 4, U, Tubi or
  Plex. The rest are on a subscription, or to rent or buy. Where each one plays
  in the UK was checked on JustWatch UK on 14 December 2026. Both languages.
  The VCR movies tab now lists 99 films, and the catalogue 616 titles. No
  channel row changed, so the live list is still 242 rows and the guides and
  their PDFs are the same as before.
- Another 35 titles from the 2000s were added: 18 films and 17 series. Eleven of
  them are free to watch with adverts, on BBC iPlayer, ITVX, Channel 4 or Tubi.
  The rest are on a subscription, or to rent or buy. Where each one plays in the
  UK was checked on JustWatch UK on 14 December 2026. Both languages. The
  catalogue now holds 581 titles. No channel row changed, so the live list is
  still 242 rows and the guides and their PDFs are the same as before.
- 35 titles from the 2000s were added: 18 films and 17 series. Eighteen of them
  are free to watch with adverts, on BBC iPlayer, ITVX, Channel 4, 5, U, Tubi or
  YouTube. The rest are on a subscription, or to rent or buy. Where each one
  plays in the UK was checked on JustWatch UK on 14 December 2026. Both
  languages. The catalogue now holds 546 titles. No channel row changed, so the
  live list is still 242 rows and the guides and their PDFs are the same as
  before.
- 35 titles from the 1990s were added: 17 films and 18 series. Nine of them are
  free to watch with adverts, on BBC iPlayer, ITVX, Channel 4, 5 or U. The rest
  are on a subscription, or to rent or buy. Where each one plays in the UK was
  checked on JustWatch UK on 14 December 2026. Both languages. The catalogue
  now holds 511 titles. No channel row changed, so the live list is still 242
  rows and the guides and their PDFs are the same as before.
- 35 more older titles were added: 23 films and 12 series, all first shown
  before 1990. The VCR movies tab now lists 74 films. Four of the new films and
  eleven of the new series are free to watch with adverts. The rest are on a
  subscription, or to rent or buy. Where each one plays in the UK was checked
  on JustWatch UK on 14 December 2026. Both languages. The catalogue now holds
  476 titles. No channel row changed, so the live list is still 242 rows and
  the guides and their PDFs are the same as before.
- Cold Storage (2026) was added to the film list. It is not free in the UK:
  JustWatch UK showed no free option on 14 December 2026. It is on NOW (Sky
  Cinema) with a subscription, and it can be rented or bought. So it does not
  appear under "Free to watch only". Both languages. The catalogue now holds
  441 titles. No channel row changed, so the live list is still 242 rows and
  the guides and their PDFs are the same as before.
- 35 older titles were added: 20 films and 15 series, all first shown before
  1990. The VCR movies tab now lists 51 films. Eight of the new films are only
  to rent or buy; the others are free or on a subscription. Where each one
  plays in the UK was checked on JustWatch UK on 14 December 2026. Both
  languages. The catalogue now holds 440 titles. No channel row changed, so
  the live list is still 242 rows and the guides and their PDFs are the same
  as before.
- The Animation and Zombie buttons under the tabs were removed, because the
  Family tab lists the Animation shelf and the Horror tab lists the Zombie
  shelf. The Kids button is back, so the Kids shelf can still be picked inside
  any tab. Both languages, 14 December 2026. No channel row changed, so the
  live list is still 242 rows and the guides and their PDFs are the same as
  before.
- The Kids button under the tabs was removed too, because the Kids tab does the
  same job. Both languages, 14 December 2026. No channel row changed, so the
  live list is still 242 rows and the guides and their PDFs are the same as
  before.
- The Horror and Comedy buttons under the tabs were removed, because the new
  tabs do the same job, and so was the "Classics (pre-1990)" button, because
  VCR movies covers it. The other genre buttons stay. Both languages,
  14 December 2026. No channel row changed, so the live list is still 242 rows
  and the guides and their PDFs are the same as before.
- Four tabs were added to the top of the page: VCR movies, Family, Horror and
  Comedy. VCR movies lists the films made before 1990. Family lists the films
  and series for the whole family, from the Kids and Animation shelves. Horror
  lists horror and zombie titles, and Comedy lists the comedy shelf. On a phone
  the tab row now slides sideways and the tab you tap comes into view, and the
  CSV download is named after the open tab. Both languages, 14 December 2026.
  No channel row changed, so the live list is still 242 rows and the guides and
  their PDFs are the same as before.
- The Freeview numbers for CBBC and CBeebies were wrong: both rows said
  "Freeview 201–204". CBBC is on Freeview 201 and CBBC HD on 203. CBeebies is
  on 202 and CBeebies HD on 204. The rows now say that, and the CBBC / CBeebies
  card says the same. Both languages, checked on 14 December 2026 against
  Freeview's own channel pages. The list still has 242 rows and the guides 242
  channels: 6 pages for print in English and 6 in Spanish, 13 on a phone in
  English and 14 in Spanish.
- Three Freeview rows were added after the list changed on 9 December 2026.
  Inside Crime was put on Freeview 92, where Blaze +1 used to be, and carries
  true crime such as Crimes That Shook Britain; BLAZE itself stays on 64.
  wedoTV Big Stories started on Freeview 140, and Love World Television Network
  on Freeview 293. All three are free. Both languages. Some Spanish channel
  names were also one row out of step, so a few rows showed the name of the row
  above them; they then showed the right name. The list then held 242 rows and
  the guides 242 channels: 6 pages for print in English and 6 in Spanish, 13 on
  a phone in English and 14 in Spanish.
- Five rows were updated in this release with what could be checked on 14
  December 2026. Warhammer TV is marked DOWN: warhammertv.com gave an SSL error (code 525), so its
  £6.99/mo and £61.99/yr prices are unchecked and the app may fail too.
  Crunchyroll no longer says "from £5.99/mo"; its own page showed $9.99, $13.99
  and $17.99 a month from outside the UK, and it offers a 7-day free trial of
  MEGA FAN. The MysteryX £4.99, Hallmark £4.49 and Sky Kids £8 prices are now
  marked as unchecked, because Amazon and Sky would not show them to us. The
  anime note on the page no longer repeats the £5.99 figure. Both languages.
  The list then held 239 rows and the guides 239 channels: 6 pages for print
  in English and 6 in Spanish, 13 on a phone in English and 14 in Spanish.
- Two rows were corrected in this release. Feed Your VCR then sold its DVD
  through a waitlist and only showed one signed tape from its own collection, so
  the row no longer said it sold a signed tape. Classix had 25 live channels of
  its own as well as films on demand, and worked on iPhone and iPad too, so the
  "not a live channel" line was gone. Both languages, checked on 14 December
  2026.
- Three film counts were corrected in this release. Archive Watch then said
  39,852 titles, the total its own Browse page gives, instead of
  42,848. BnW Movies then said "about 506" films, the number on its 21-page film
  list, instead of over 530; the site still advertises 530+ in its title. Retro
  Drive-In then named its 455 free features, plus vintage cartoons and serials,
  instead of "hundreds". Both languages, checked on 14 December 2026. The live
  list is still 239 rows and the guides 239 channels: 6 pages for print in
  English and 6 in Spanish, 13 on a phone in English and 14 in Spanish.
- Four rows brought up to date after opening each site again. HibingeTV then
  listed 1,096 free public-domain films and early TV, so the old genre counts
  were gone from the row. Public Movie Tube then said "about 270 titles", which
  is what its own pages list, instead of 273. Classix then also sold a one-off
  lifetime plan at $49.99, next to $4.99 a month and $29.99 a year; its free
  part stayed free and needed no card. OldieFlix then offered an optional free
  account that syncs your list and Continue Watching across devices and adds
  profiles; every film still played without one. Both languages, checked on
  14 December 2026. The live list was then 239 rows and the guides 239
  channels.
- New row: Feed Your VCR, feedyourvcr.com. Hundreds of strange VHS tapes, bad
  films and other people's home videos, put online as they get digitised: awful
  instructional videos, odd informational clips and a whole film that is just an
  aquarium for an hour. The tapes and clips are free to watch, with no
  subscription. The site also has browser games made from the videos, and sells
  its own DVD and a signed tape. It is a website only, so it has no Freeview or
  Sky number. Both languages, checked on 14 December 2026. The live list was then
  239 rows and the guides 239 channels.
- New row: Online VCR OS, onlinevcr.ca. A pretend VCR sitting on a computer
  desktop in the browser: live VHS tapes on Twitch on Tuesday, Friday and
  Sunday, a second Twitch channel called HESHFLIX, and a video art archive of
  seven clips from the Internet Archive and YouTube. It is free to watch and
  has no subscription. It is a one-person art project, so it holds tapes and
  clips, not a film library. It is a website only, so it has no Freeview or Sky
  number. Both languages, checked on 14 December 2026. The live list was then 238
  rows and the guides 238 channels: 6 pages for print in English and 6 in
  Spanish, 13 on a phone in both.
- Three free public-domain film sites joined the live list, for old films of
  every kind — jungle and Tarzan pictures, family films, comedy, science
  fiction, sword-and-sandal Romans, action and thrillers. Archive Watch,
  archivewatch.org: 42,848 films and TV shows from the Internet Archive, with
  browse by genre, decade and A to Z, free with no account and no adverts, on
  the web and on Apple TV, iPhone, iPad, Mac, Android, Google TV, Fire TV and
  Roku. HibingeTV, hibingetv.com: public-domain films and early TV sorted by
  genre, with 437 comedy films, 110 horror, 103 adventure, 82 thrillers, 61
  westerns and 49 family titles, free with no paywall. Public Movie Tube,
  publicmovietube.com: 273 public-domain films by genre, from Tarzan pictures to
  The Kid, free to stream. All three are websites or apps, not live channels, so
  none has a Freeview or Sky number. Both languages, checked on 14 December
  2026. The live list was then 237 rows and the guides 237 channels: 6 pages for
  print in English and 6 in Spanish, 13 on a phone in both.
- New row: RetroFlix, retroflix.org. A free archive of public domain films and
  cartoons with over 3,000 items — silent pictures, 1930s cartoons, old
  documentaries and anime — and the videos play from the Internet Archive. It
  has no adverts and needs no account, has no subscription, is a website only,
  and has no Freeview or Sky number. Both languages, checked on 14 December
  2026. The live list was then 234 rows and the guides 234 channels: 5 pages
  for print in English and 6 in Spanish, 13 on a phone in both.
- Four free retro film sites joined the live list: BnW Movies (over 530
  public-domain black-and-white films), OldieFlix (old horror, film noir,
  cartoons and old TV), Retro Drive-In (hundreds of B-movies, cult films and
  vintage cartoons) and YTB.my (4,697 public-domain films from the silent era to
  the 1960s). All four are free with no account and no subscription, are
  websites only, and have no Freeview or Sky number. Both languages, checked on
  14 December 2026. The live list was then 233 rows and the guides 233 channels:
  5 pages for print in English and 6 in Spanish, 13 on a phone in both.
- New row: Classix, classixapp.com. A classic-film site with over 1,000 films
  from the 1920s to the 1980s, plus classic TV and 25 live channels. It is free
  and has no adverts; Classix+ is the paid plan, about $4.99 a month or $29.99 a
  year. The row opens the site, and the Android button opens the Classix app on
  Google Play. Both languages, checked on 14 December 2026. The live list is now
  229 rows, and the guides are 229 channels: 5 pages for print in English and 6
  in Spanish, 13 on a phone in both.
- Sky One is back. Sky closed Sky Showcase and Sky Max on 24 February 2026 and
  put Sky One back on the same number, so the row that said "Sky Showcase (was
  Sky One)" now says Sky One, with the date of the change. Its numbers are the
  same: Sky 106, Sky Glass/Stream 106 and Virgin 109. Sky Atlantic is now on
  Virgin too: it arrived on 1 April 2026 on Virgin 111, so that row no longer
  says it is not on Virgin. Both rows in both languages. Checked on 14 December
  2026 against Sky's own announcement and Virgin's channel guide. The four
  guides are rebuilt: 228 channels, 5 pages for print, 12 on a phone in English
  and 13 in Spanish.
- Travelxp now says it is free on Sky, but the website and app need a paid plan.
  The channel's own "where to watch" page says its linear channels are free
  and the 4K service is not, and its subscription page sells Red HD at $49.99 a
  year and Red 4K at $59.99 a year, with no free trial. Both languages. Checked
  on 14 December 2026.
- The U rows (U&Dave, U&Drama, U&W, U&Yesterday, U&Eden) now say the U app
  asks for a free account. The discovery+ rows (Quest, Really, TLC, Quest Red,
  DMAX, Food Network) now say discovery+ needs a paid plan: its only UK plan is
  £3.99 a month. Sky Arts no longer opens NOW, which asks for money; it opens
  the free Freeview page and says there is no free web stream. All six rows
  (Quest, Really, TLC, Quest Red, DMAX, Food Network) open their free Freeview
  page. Both languages. Checked on 14 December 2026.
- GB News now says its website asks for a free account, because the stream on
  gbnews.com is behind a sign-up. Sky News Arabia now opens the Arabic channel's
  own live page, skynewsarabia.com/web/livestream, instead of the English Sky
  News. Both changes in both languages. Checked on 14 December 2026.
- Removed the CNN International row from the live list, in both languages. The
  row said CNN International was free on cnn.com, but cnn.com now sends viewers
  to a watch page that asks for a TV provider, so the free claim no longer
  held. Checked on 14 December 2026. The four guides are now 228 channels,
  5 pages for print, 12 on a phone in English and 13 in Spanish.
- Google Play buttons cleaned up. Thirteen rows no longer show one, because the
  search turned up a different app or nothing usable: Anime-Planet, GINX TV,
  B4U Movies, B4U Music, That's TV, TRT World, Television X, Xpanded TV,
  Babestation, XVideos, Pornhub, XNXX and YouPorn. MUTV and LFCTV now open
  their own app pages instead of a search: Manchester United TV - MUTV, and
  ALL RED Video, the app that used to be called LFCTV GO. Checked on Google
  Play on 14 December 2026. The guides and PDFs carry no links, so only the
  page and the zip changed.
- The Pokémon TV row's Watch live button now opens the UK Pluto TV address for
  the channel (pluto.tv/uk/live-tv/6683cd71a1d7ad000866ec6a) instead of the
  US one (6675c7868768aa0008d7f1c7). Pluto TV keeps a separate station ID for
  each country, and the US one sent UK visitors to the American copy of the
  page. Where the facts come from: the channel lists the EPG project keeps
  for Pluto TV (pluto.tv_uk and pluto.tv_us), and the same channel logo under
  both IDs, checked on 14 December 2026. The guides and PDFs carry no links,
  so only the page and the zip changed.
- New live row: VHS Vault, the retro video shop from BackWhen TV. It gives
  1980–2005 films and series on 3D video-tape shelves you flip with the
  remote, in an app for Android TV, Google TV, Fire TV, phones and tablets.
  The app goes on with the free Downloader app (code 9638119) or the file
  from backwhentv.com; on Roku it is a manual install while it waits for the
  Roku store. The row says it is on demand, not a live channel, so it has no
  Freeview or Sky number. Where the facts come from: BackWhen TV's own pages,
  checked on 14 December 2026. The four guides were rebuilt with the row:
  229 channels, 5 pages for print, 12 for a phone.
- New live row: Pokémon TV. It gives the free Pokémon channel from WildBrain:
  Pluto TV and Samsung TV Plus, 25 seasons of the original Ash and Pikachu
  series, on a schedule and with adverts. It says the old Pokémon TV app
  closed in March 2024 and that full episodes now also run on the official
  Pokémon TV YouTube channel, and that it has no Freeview or Sky number.
  Where the facts come from: Pokémon's own UK page lists the Pluto TV live
  channel and the YouTube channel, and WildBrain's February 2026 note names
  Pluto TV and Samsung TV Plus in the UK. The four guides were rebuilt with
  the row: 228 channels, 5 pages for print, 12 for a phone.
- The two phone PDF guides carry the same Android TV and Google TV note,
  under the Vizio line, and are still 12 pages each.
- The two printable PDF guides carry the Android TV and Google TV note as
  well, under the Vizio line, so the printout says where to get a browser.
  They are still 5 pages.
- The two web guides name Android TV and Google TV at the top as well: those
  sets have no browser either, so the line sends the reader to the Google
  Play Store first. The printed PDFs are unchanged.
- The "On your TV" steps now cover Android TV and Google TV sets: they have
  no browser of their own, so the steps open the Google Play Store from the
  apps row, get a browser from it, then type the site address.
- Big text keeps the sheet the same width, so the page no longer jumps
  sideways when the size changes, and the switch buttons are bigger for a remote.
- Both web guides have a small text size switch: Normal or Big text, chosen
  with a click, kept for next time and hidden on a phone and in the printout.
- The wide-screen guide text drops one more step, as asked: 15px names, 14px
  details and a 1300px sheet.
- The wide-screen guide text now steps up by a smaller amount: 17px names,
  15px details and 1400px sheet, instead of 17/16px on 1500px.
- The two web guides use bigger text on wide screens, from 1200px, the same
  way the main site does: 17px names, 16px details and a wider sheet, so the
  guide reads from a sofa on a TV. Phones and the printed PDF are unchanged.
- The two web guides now show the same red play icon in the browser tab as
  the main site, so all three pages match.
- The install steps now end with a short note: if you already have the old
  icon, remove it and add the app again, so the red one shows. The TV steps
  carry the same note for a saved bookmark.
- The small icon in the browser tab is now the red play tile that phones and
  televisions show for the app, instead of a dark square with a gold mark.
  At 16 pixels the old tab icon read as black and white. The page, the
  manifest and the offline cache now carry a new version of the icon, so a
  device picks up the colour one. An icon already sitting on a home screen
  stays until the app is removed and added again.
- The printable guides now end with the same board games group, in both
  languages: the two web pages, the two print PDFs and the two phone PDFs.
  The print rows sit a little closer together, so each language still prints
  as five A4 pages.
- The Live TV tab has a new section, “Board games: watch and play”, with three
  free places to watch or play: No Rolls Barred and Shut Up & Sit Down on
  YouTube (both British, no account) and Board Game Arena, where a free
  account joins any table and only opening a table for the premium titles
  needs the paid plan. Checked 13 December 2026.
- The catalogue now has a one-tap “Led by women” filter, next to “Free to
  watch only”, and a “Free and led by women” switch for the 18 titles
  that are both. The genre counts follow whichever filters are on.
- The install steps written in this file now match the two install pictures
  word for word, in both languages.
- The Spanish notes were rewritten to read as Spanish rather than as a
  translation of the English.
- The site itself is unchanged apart from one addition: Ghosts (BBC, 2019),
  which is on BBC iPlayer and Netflix, brings the catalogue to 270 titles.
- Vigil (BBC, 2021) is in there as well: all three series are free on BBC
  iPlayer.
- Killing Eve (BBC, 2018) joins them: all four series are free on BBC iPlayer,
  and it is also on Netflix and Disney+.
- Broadchurch (ITV, 2013) is in too: free with ads on ITVX, and also on Netflix
  and Disney+.
- Twenty more titles, checked against each service: five action films (John
  Wick, Mission: Impossible - Fallout, The Batman, Baby Driver, Heat), five
  science fiction (Blade Runner 2049, The Martian, Tenet, The Expanse,
  Fallout), five anime (Vinland Saga, Solo Leveling, Dandadan, Delicious in
  Dungeon, Blue Lock) and five led by women (Wicked, Poor Things, The
  Handmaid's Tale, The Queen's Gambit, Maid).
- Ten love films join the Romance shelf, each checked against the services:
  The Notebook, Before Sunrise, 10 Things I Hate About You, Pretty Woman,
  The Holiday, Past Lives, Rye Lane, Last Christmas, Crazy Rich Asians and
  Roman Holiday. The catalogue is now 302 titles.
- Nine 18-rated films join a new Steamy shelf, each checked against the
  services: Eyes Wide Shut, Showgirls, The Handmaiden, Fatal Attraction,
  Unfaithful, Blue Is the Warmest Colour, Cruel Intentions, The Dreamers and
  The Piano Teacher. The catalogue is now 311 titles.
- Twelve more films led by women, each checked against the services: Kill
  Bill: Vol. 1, Erin Brockovich, Million Dollar Baby, The Devil Wears Prada,
  Mean Girls, Bridesmaids, Hidden Figures, Lady Bird, Promising Young Woman,
  Nomadland, The Favourite and CODA. The catalogue is now 323 titles.
- Ten more 18-rated films on the Steamy shelf, each checked against the
  services: Crash, Boogie Nights, The Duke of Burgundy, Nymphomaniac Vol. I
  and Vol. II, Benedetta, Titane, Blue Velvet, Mulholland Drive and Damage.
  The catalogue is now 333 titles.
- The main download is now the single on-the-box.html file, which opens
  without unzipping; the zip is kept for hosting and installing.
- Twelve more series led by women, checked against the services: Mare of
  Easttown, Big Little Lies, Sharp Objects, Unbelievable, Dead to Me, Bad
  Sisters, I May Destroy You, The Diplomat, Orange Is the New Black, Gilmore
  Girls, Call the Midwife and Sex and the City. The catalogue is now 345
  titles.
- The small 18 badge now also sits on the horror films the BBFC rates 18:
  The Substance, The Exorcist, The Thing, Midsommar, Scream, Hellraiser,
  Barbarian, Ready or Not and Evil Dead Rise. The rest of the shelf is 15 and
  carries no badge.
- Seven more romance films and one series, each checked against the services:
  Sleepless in Seattle, You've Got Mail, Portrait of a Lady on Fire, Moulin
  Rouge!, Silver Linings Playbook, Palm Springs and Brooklyn, plus the whole
  of Buffy the Vampire Slayer. The catalogue is now 356 titles.
- The 18 badge now also sits on the 25 series the BBFC rates 18, from The
  Sopranos, Breaking Bad, Peaky Blinders and The Wire's shelf-mates to The
  White Lotus, The Boys, Sex and the City and The Inbetweeners. Series the
  BBFC passes at 15 or lower, such as Fleabag and Buffy, carry no badge.
- Film4 +1 joins the live TV list: Freeview 47, Sky 314, Virgin 430 and
  Freesat 301, checked on Channel 4's own channel guide; it is not carried on
  Sky Glass or Sky Stream.
- The Buffy card now says it covers all seven seasons, in both languages, so
  nobody has to guess whether it is the whole run.
- The Classics shelf (everything from before 1990: 47 titles, 27 films and 20
  series) now has a download button. It saves the list you are looking at as a
  CSV with title, year, genre and where to watch, which opens in Excel or
  Numbers. Filters apply, so "Free to watch only" downloads just the free ones.
- On a phone the Classics download now runs the full width of the column, so it
  is a proper bar above the cards instead of a small pill with empty space
  beside it. On a computer it stays a small button.
- The download button now sits on every shelf, not just Classics, so any list
  you have filtered to can leave as a CSV: all 356 titles, Films, Telly, Kids,
  one genre, free only, led by women, or a search. The file name says which
  slice it is, e.g. on-the-box-films-comedy-free.csv, so they do not collide.
- The download button now sits in the bar beside the search box, so it stays on
  screen while you scroll a long shelf. On a phone the label folds away and it
  becomes a large download arrow next to the search field.
- The pinned bar now keeps clear of the phone's own clock and camera notch when
  the page runs as an installed app, so the download arrow is never tucked
  under the status bar. On screens without a notch nothing moves.
- How to Lose a Guy in 10 Days (2003) joins the Romance shelf, checked on
  JustWatch UK: it streams on Netflix, Prime Video and Paramount+, and the BBFC
  rates it 12A. It is a two-hander, so it is not counted as led by women.
  The catalogue is now 356 titles.
- The Proposal (2009) and 27 Dresses (2008) join the Romance shelf, both checked
  on JustWatch UK: The Proposal streams on Prime Video and Disney+, 27 Dresses
  on Disney+, and the BBFC rates both 12. The catalogue is now 356 titles.
- The Spanish channel list lines up with the English one again: from Film4 +1
  onwards each Spanish row was showing the next channel's numbers. All 192
  channels match now, and the printable live TV guide (English and Spanish)
  has been rebuilt from that same list.
- The strip that pins to the top on a phone is now just the search field and
  the download arrow, about 65px instead of 160px: the tabs scroll with the
  page rather than travelling with it. The arrow still clears the phone's
  clock and notch, and the strip disappears on the live TV view, where there
  is nothing to search for or download.
- The tabs travel with the pinned strip again, as one slim row that slides
  sideways on a phone, so Films or Telly is one tap away from anywhere on the
  page. With the tabs the strip is 113px tall on a 320px phone, against 65px
  without them, and drops to 64px on the live TV view, where the search field
  goes away.
- On a phone the five tabs now read All, Films, Telly, Kids and Live TV, so
  all five fit across a 320px screen without sliding. Wider screens still say
  Everything and Live TV & channels. In Spanish they read Todo, Películas,
  Series, Infantil and Directo.
- U&DaveJaVu joins the live TV list: U&Dave an hour behind, free. Freeview
  74 (not every transmitter carries it), Sky 211 (212 in Wales) and Virgin
  327, checked against Freeview's own channel list and the UK channel guides
  for November 2026. It is not on Sky Glass/Stream or Freesat, and there is no
  live stream of it in the U app. Both printable live TV guides have been
  rebuilt with it, so they now list 193 channels.
- The install area now offers the whole page as a zip download, next to the
  install button, with a line saying that unzipped it opens without a
  connection on a phone, tablet or TV browser.
- The single on-the-box.html file now has its own copy of the app manifest
  beside it in the zip, so opening it from the download no longer reports a
  missing manifest in the browser console.
- The zip now carries the printable live TV guides as well: the English and
  Spanish PDFs and their two web-page versions, in a guides folder.
- The guides folder now has phone editions too: live-tv-guide-phone.pdf and
  live-tv-guide-phone-es.pdf, one column on A4, so a phone can read them
  without panning sideways. The print editions are unchanged.
- The live TV view now links all six guides on the page itself: the print
  PDFs, the phone PDFs and the browser versions, each in English and Spanish.
  They are served from the site under guides/ as well as being in the zip.
- The footer now lists all six guides on three short lines (print, phone,
  browser), each with English and Spanish. On a narrow screen the two links
  stay together, so a line never breaks after the dot.
- The two browser guide links now end in .html, so they also work when the
  page is opened from an unzipped folder. On the site that address redirects
  to the same guide, so nothing changes there.
- The zip now carries icon-180.png at its top level as well, so the iPhone
  home-screen icon is found when the page is opened from the folder.
- Opened from the folder, the "Download the whole page as a zip" button now
  hides itself, since the zip cannot contain itself. On the site it stays.
- The three guide cards in the Live TV view now fill the width: three equal
  columns on a computer or TV, and on a tablet the third card takes the whole
  row instead of leaving an empty slot beside it.
- The install area now spells out the steps for each phone as well as
  showing the button: iPhone and iPad (Share, then Add to Home Screen,
  then Add), Android in Chrome (the three dots, then Install app, then
  Install), and Android in Samsung Internet (Add page to, then Home
  screen, which only opens inside the browser). The steps show on phones
  and tablets, in English and Spanish.
- Cartoon Network now has its own card in the Kids tab, saying where to
  find it: Sky 601-602, Virgin 704-705 and NOW, with its shows on
  HBO Max.
- Cartoonito has a card of its own in the Kids tab too, with Sky 610,
  Sky Glass/Stream 211, Virgin 706 and NOW.
- The search box finds channels as well as films and shows now: type
  "Cartoon Network" and the channel comes up with its numbers and a
  watch-live link.
- Boomerang has a card in the Kids tab too, with Sky 603, Sky
  Glass/Stream 210, Virgin 730 and NOW.
- A search stays in the tab you are on: in Kids it only brings up kids
  shows and kids channels, and the Films tab leaves channels out.
- Nickelodeon has a card in the Kids tab too, with Sky 604, Sky
  Glass/Stream 205, Virgin 712 and NOW.
- Sky Kids has a card in the Kids tab too, with Sky 609, Sky
  Glass/Stream 203, Virgin 707 and NOW.
- The free kids channels — POP, Tiny Pop, Ketchup TV and Ketchup Too —
  have cards in the Kids tab as well, each with its Freeview number.
- The rest of the kids channels now have cards there too: Nick Jr,
  Nicktoons, Disney Jr, BabyTV and CBBC/CBeebies, with their numbers.
- POP UP (Freeview 207) and Cartoon Classics (Freeview 210) have cards
  there as well, both free and streamed.
- RTÉjr / Cúla4 has a card too, with its Northern Ireland numbers: Sky
  621 & 624, Sky Glass/Stream 213 & 214.
- That RTÉjr / Cúla4 card is now two: RTÉjr (2011) on Sky 621 and Sky
  Glass/Stream 213, and Cúla4 (2023) on Sky 624 and 214.
- The Sony Entertainment TV row now just says Sony TV, the name in Sky's
  guide.
- BritBox has a card saying it has gone: since April 2024 its shows
  are only on ITVX Premium.
- The BritBox card stays at the top of the Telly tab whatever genre
  is picked, so nobody goes looking for an app that closed. The count
  above the cards reads "13 series and 1 service in Horror" rather
  than calling the notice a series.
- The channel list and the music list on the Live TV tab each have a
  "Download this list (CSV)" button, so the whole channel list can be
  kept as a spreadsheet, in whichever language is on screen.
- The three Utsav rows are Star Plus, Star Gold and Star Bharat again,
  as Sky's guide lists them since 13 August 2026; the notes say which
  name each one used to carry.
- Three channel rows the audit found missing are in: Cartoon Classics on
  Freeview 210 (in the kids stretch), Sky 607 and 608 on the CBBC and
  CBeebies rows, and Freeview 98 on Travelxp.
- The CBBC / CBeebies card now gives the Sky numbers too, so it reads
  like the channel rows below it.
- The Live TV channel list was checked against Freeview's own list of
  18 November 2026. Cartoon Classics is no longer on Freeview 210, so
  its row and its Kids card say so; POP is 205 and Tiny Pop 206 rather
  than a 205-207 range; Travelxp keeps only its Sky number, since
  Freeview 98 is wedotv Movies UK; Great! Romance is on Freeview 52 as
  well, under its Christmas name until January. Added: POP UP (207),
  wedotv Movies UK (98), Great! Player (62) and Lucky Cat TV (63).
- The Sky Stream card gives the real rolling price (£18, not £15) and
  Ultimate from £24; HBO Max now says three plans, not four, and gives
  the 12-month TNT Sports price.
- The printable Live TV guides (HTML and PDF, English and Spanish)
  were rebuilt from the current channel list: 198 channels and 8
  music rows, including the renames and the recent additions, and
  dated 5 December 2026.
- The free-to-watch cards were corrected: the 5 app now lists 5DRAMA and
  5ACTION as well as the Paramount channels, and the Freely card says it
  can come as a plug-in puck. The unverified CBS News 24/7 line is gone
  from the CBS on Pluto TV card.
- Red One (2024) is on the list: the Christmas action film with Dwayne
  Johnson and Chris Evans, streaming on Prime Video.
- The pay-TV cards were rechecked. HBO Max now has four plans (the 5.99
  standard with adverts was missing), the Shudder card drops the App
  Store price we could not confirm in favour of the 4.99 Prime Video
  channel, and Virgin TV starts at 31.99 for the 200+ channel bundle,
  with the 28.99 Flex TV deal named separately.
- Three free-to-watch cards were brought up to date: U now includes
  U&Eden and names both paid channels (U&Gold and U&Alibi); BFI Player
  says it is mainly a 6.99 a month subscription, with rentals and a free
  archive section; and the CBS card says the American network has no
  home here, rather than "CBS has no UK channel".
- Twenty-five film and TV cards were checked against UK listings and
  corrected. Most had said Prime Video when Prime only rents them, so
  they now say "To rent only" (Oppenheimer, Whiplash, Nope, Showgirls
  and others), and The Twilight Zone says "To buy only". Top Gun:
  Maverick moved to Paramount+ and NOW Cinema, 28 Days Later to BBC
  iPlayer, Halloween to Shudder, Gomorrah and Chernobyl to NOW, and
  The King's Speech keeps only ITVX.
- Cards with no subscription now carry a small "To rent only" badge
  (Solo para alquilar in Spanish) in the slot where service chips go,
  instead of the sentence tacked onto the description, and The Twilight
  Zone shows "To buy only". Those cards no longer look empty.
- 28 Days Later has left BBC iPlayer and now only rents (£3.49), so it
  carries the rent-only badge. Notting Hill is no longer free on
  Channel 4; it is on NOW (Sky Cinema).
- Nine films have left BBC iPlayer: Bridget Jones's Diary, Longlegs,
  Shaun the Sheep Movie, Past Lives, Blue Velvet, Zog, Last Christmas,
  Get Out and The Substance. Each keeps its other services, and Past
  Lives, Blue Velvet, Longlegs and Zog now show the rent-only badge.
  (Their iPlayer windows end between 8 Dec 2026 and 31 Jan 2027.)
- Hetty Feather leaves BBC iPlayer on 5 March 2027, when its last
  episodes expire, so the card now shows the buy-only badge (Apple TV
  and Amazon sell the series). Mortimer & Whitehouse: Gone Fishing,
  Gavin & Stacey and This Country stay on iPlayer: their remaining
  episodes run to Dec 2027, Dec 2034 and May 2027.
- Three cards now say which episodes leave BBC iPlayer soon: Gone
  Fishing series 1–3 and 5 go on 31 January 2027, This Country series
  2–3 on 27 January 2027, and Gavin & Stacey, every series and special,
  on 14 February 2027.
- BBC iPlayer is gone from six cards whose runs end before March:
  Octonauts, Bluey, Fireman Sam, Bob the Builder, Peter Rabbit and
  The Worst Witch. Each keeps its other services.
- Five cards now say when their BBC iPlayer episodes end: Topsy and
  Tim on 31 March 2027, Would I Lie to You? by 1 April 2027, and
  four episodes each of Grace's Amazing Machines (10 April),
  Swashbuckle (15 April) and Dodger's specials (18 April).
- Three cards now give their iPlayer exit dates: Raa Raa the Noisy
  Lion on 30 April 2027, Yes Minister on 6 May 2027, and Grizzy and
  the Lemmings by 2 June 2027. This Country's note now says it goes
  for good on 26 May 2027.
- The QI card now says 339 of its episodes leave BBC iPlayer by
  3 March 2027, while four stay until March 2028.
- Five cards now say which of their episodes leave BBC iPlayer in
  2027: The Traitors loses its Fireplace extra on 4 February,
  Silent Witness series 29, 1 and 5 by 28 May, Something Special's
  We're All Friends episodes on 25 April, The Next Step series 1 on
  30 April and Malory Towers series 1 on 17 May.
- Six cards now show the buy-only badge, as none has another
  streaming home: Raa Raa the Noisy Lion, This Country, Dodger,
  Silent Witness, The Traitors and Something Special, all sold on
  Apple TV. Topsy and Tim and The Next Step are gone from the list:
  neither is sold or streamed anywhere else in the UK.
- The six buy-only cards now give an idea of the Apple TV price:
  £8.99 for Raa Raa, £7.99 for Something Special's volumes, £9.99 for
  Dodger, £7.99 to £9.99 for The Traitors, £9.99 a series for This
  Country (The Aftermath £2.49) and £9.99 to £15.99 for Silent
  Witness.
- Doctor Who now shows the buy-only badge: the 2005 series is sold as
  a download on Amazon Video and Sky Store. Old Jack's Boat and The
  Story of Tracy Beaker are gone from the list, as neither is sold
  digitally here.
- Thirteen more cards now show the buy-only badge, as each is sold in
  the UK but has no other stream: Happy Valley, Vigil, I May Destroy
  You, Call the Midwife, The Thick of It, The Great British Sewing
  Bee, The Repair Shop, Interview with the Vampire, Postman Pat:
  Special Delivery Service, Chuggington, Horrible Histories, Deadly
  60 and Scooby-Doo and Guess Who?.
- The seven Julia Donaldson films — The Gruffalo, Room on the Broom,
  Stick Man, The Highway Rat, Superworm, Tiddler and The Snail and
  the Whale — now show a new "To buy or rent" badge. Each can be
  bought or rented in the UK, so neither old badge told the truth.
- Strictly Come Dancing now shows the buy-only badge, as some of its
  series are sold on Apple TV.
- Antiques Roadshow now lists U next to BBC iPlayer: 68 episodes,
  apparently one recent series, are free with ads there.
- In the Night Garden now lists YouTube next to BBC iPlayer: its
  official channel posts full episodes.
- Bluey, Teletubbies, Octonauts and Bob the Builder now list YouTube:
  their official channels post full episodes.
- Seven more kids shows now list YouTube: Fireman Sam, Postman Pat,
  Peter Rabbit, Bing, JoJo & Gran Gran, Dennis & Gnasher and
  Go Jetters.
- Go Jetters no longer lists YouTube: only compilations, not full episodes.
- Go Jetters now lists CBeebies instead of YouTube: whole episodes are on TV.
- Spelunkr joins the free TV list: 39 retro channels made from archive tapes.
- Spelunkr card text trimmed to two lines so its link lines up.
- Pluto TV UK now links straight to pluto.tv/gb/, not the old /uk/ redirect.
- Channelbox joins the free list: 90+ channels on Freeview 271 and Freely 561.
- YouTube's free film library added: studio films with ads, no subscription.
- Channelbox card now just says free channels on 271 and 561, no count.
- iPlayer, ITVX, Channel 4 and 5 cards now say a free account is needed.
- CBS on Pluto TV now links to the UK Pluto page, not the American one.
- Channelbox text lengthened so its Open link lines up with its row.
- Free list intro now names YouTube and Channelbox too, in both languages.
- The Third Man added: 1949, black and white, free on Plex.
- Christmas Plus added: free Christmas films and live holiday channels.
- Late Fee TV added: public-domain retro cable channels, free, no account.
- 90sTV added: free 1990s music, cartoons and ads, played from YouTube.
- Free-list intro now names 90sTV for 1990s clips.
- Turnstr+ added: free films and series from independent filmmakers.
- Turnstr+ description shortened so its card matches the others.
- Plex description lengthened so its card matches the others.
- Free cards now keep a minimum height, so short entries no longer shrink.
- Free cards: descriptions sit level under the name, even when short.
- Longer descriptions for BBC iPlayer, Plex, Samsung TV Plus and Rakuten TV.
- Pay TV cards line up: price, description, chips and link share a height.
- Channel names get a two-line slot on wide screens; locations align.
- Download rows share one height; every "How it works" link lines up.
- Free-list rows share one height; every "Open" link lines up.
- TV-guide link rows share one height, so the second row matches.
- New "On your TV" section: Samsung and LG browser steps, plus mirroring.
- TV mode from 1400px: larger text and a compact header.
- TV steps: type the address from the SmartThings or ThinQ app.
- TV mode now starts at 1200px, so 1280-wide TVs get the bigger text.
- TV mode: service and tag chips are 16px, not 14px.
- TV mode: tighter search, tabs and genre chips; 1280x720 shows the films.
- TV mode: genre chips and search tighter; more of the first film row shows.
- TV mode: header 286 to 183px; language moves to the corner, films higher.
- Wide TVs: page widens above 2000px so the films fill the screen.
- TV mode: a Back to top button appears once you scroll down.
- New “No sign-up” section for free sites that need no account.
- YouTube films now opens YouTube's Free with ads view.
- Turnstr+: say to pick Continue as Guest on its login screen.
- HBO Max: TNT Sports is its own plan, not a bolt-on to the TV plans.
- Hidden heading on the film grid so screen readers do not skip a level.
- CBS on Pluto TV opens Pluto's round-the-clock CSI channel, not its home page.
- CBS card: dropped Matlock, which is not on Pluto TV in the UK.
- CBS card: JAG added, with its own free channel on Pluto TV UK.
- YouTube films: free TV shows are US and Australia, not US only.
- 5 app: list 5SELECT; dropped the unsupported Paramount channels line.
- Shudder: the Prime Video channel is £5.99, not the £4.99 we showed.
- Channel 4 downloads need a free account, not Channel 4+.
- Catalogue: BBC iPlayer dropped from Teletubbies and Regular Show.
- Catalogue: Teen Titans Go! is not on BBC iPlayer; Nosferatu has left NOW.
- New grown-up shelf: 36 films, 18-rated, checked against their UK services.
- New late-night section: what the free channels show after 10pm.
- 18+ button in the filter row jumps straight to the grown-up shelf.
- 18-rated series now sit on the grown-up shelf too, not in the main grid.
- Fight Club, Fatal Attraction and Unfaithful are 15 in the UK, not 18.
- Toonami row now links to HBO Max and names the UK homes of its shows.
- New line under the late-night cards: no UK channel has a regular anime slot.
- Adult Swim row now names HBO Max and Disney+ and its button says HBO Max.
- Buttons now name the service they open when it is not a live stream.
- ITV1 to ITV4 and the 5 channels now open their live players.
- 5STAR now opens its own live page instead of 5's live TV hub.
- ITV1 now opens its live player directly, without the redirect.
- Added the UK adult channels to the live list, with 18+ notes.
- Added an 18+ warning line above the adult channels.
- Television X now links to its official site.
- Xpanded TV now links to its official site.
- The three Aylo channels now link to Aylo's adult pack page.
- Search results for adult channels now carry the 18+ warning as well.
- Added XVideos to the adult rows, marked as a site and not a channel.
- Added Pornhub to the adult rows, marked as a site and not a channel.
- Added XNXX and YouPorn to the adult rows, with their UK access notes.
- Adult rows now say they are not carried on Sky Glass or Sky Stream.
- Parental-controls note now covers the adult channels on Freeview and Freely.
- 18+ warnings no longer say Freeview and Freely use a PIN of their own.
- The Babestation Sky row no longer claims a PIN: Sky hides adult channels.
- Adult Channel now links to Aylo's pack; its old domain is for sale.
- Sky 902 runs all hours; Freely's adult numbers need an aerial.
- Added Xumo Play to the free live services (UK: Sky Glass/Stream only).
- XXX Girl Girl row now mentions the free 8-10:10pm window listings report.
- Added Boared Games TV, a free retro channel tuner, to the no-login list.
- Added BackWhen TV, another free retro channel player, to the no-login list.
- Boared Games TV and BackWhen TV now show in the first four no-login cards.
- Shortened the Boared Games and BackWhen blurbs to keep card rows compact.
- Free services: 5SELECT is now 5DRAMA, and Xumo Play is also on Sky Q.
- Boared Games TV has no iPhone app; Internet Archive rights vary per upload.
- Clarified ITVX/Channel 4 ad-free limits plus Samsung and YouTube wording.
- Shortened the CBS on Pluto TV and Xumo Play blurbs to keep card rows even.
- Free list rows now size to their own tallest card, not the whole block.
- Narrow phones: free and no-sign-up cards now hug their text, no height floor.
- Phone cards hug their text above 380px too, not just the smallest screens.
- Card styles now use one selector each; nothing looks different.
- Card links now have a 40px tap box on phones and tablets.
- Long card buttons now wrap onto a second line instead of widening the page.
- Wide screens: the channel guide shows four cards across, not five.
- In Spanish, wide screens show three guide cards across, so both buttons fit.
- The wide-screen guide layout now starts at 1300px instead of 1400px.
- Spanish guide cards now keep a 380px minimum width on wide screens.
- So the move to three across now starts at 1230px, not 1300px.
- From 1780px the page is wider, so Spanish fits four wide guide cards.
- On very wide screens Spanish stops at four guide cards, so no card sits alone.
- The page now lists the full web address of every download, so anyone can
  get the zip and the guides without an account.
- The page now stays exactly as wide as a small phone screen, so the longest
  switch no longer makes it slide sideways at 320 pixels in Spanish.
- Warhammer TV is now in the live TV list, with its price and a note that it
  is a paid app, not a channel with a number.
- The printed and phone guides now list Warhammer TV too, in both languages,
  and say they were checked on 9 December 2026.
- The Warhammer TV button now opens warhammertv.com, the site itself, instead
  of the Warhammer+ sales page.
- The S4C, Talking Pictures TV and That's TV buttons now open pages that work;
  the old ones were a 404, a for-sale domain and a parked domain.
- Playlet, the free YouTube app for Roku, is now on the live TV list, in both
  languages. It has no channel number because it is an app, not a channel.
- Its button opens the Roku store page, and it has no Android button because
  there is no Android version. The printed and phone guides list it too.
- Buttons on 39 small channels now open that channel's own app or site, not
  another service's. Fixes include Islam Channel (was EWTN), SonLife (was GOD
  TV), NHK, Euronews, France 24, NDTV, TRT World and Arirang (were Al Jazeera
  or CNBC), Bloomberg (was CNBC), TJC, Gemporia, HobbyMaker, Must Have Ideas
  and Ideal World (were QVC), Racing TV, MUTV and LFCTV (were Premier Sports),
  Travelxp, GINX and Red Bull TV (were Blaze), and B4U, Zee on ZEE5 and Star
  Plus, Star Gold, Star Bharat and Colors on JioHotstar (all were Blaze).
- RTÉ One, RTÉ2 and RTÉjr open the RTÉ Player, TG4 opens tg4.ie and Cúla4
  opens cula4.com. RTÉjr and Cúla4 are now two rows, one button each.
- Sony TV, Sony Max, Sony SAB, Sony Max 2, Colors Rishtey, Colors Gujarati and
  Colors Cineplex have no app of their own in the UK, so they say "Satellite
  and cable only - no app" instead of opening another service.
- The six printed and phone guides list 213 channels now, with RTÉjr and
  Cúla4 on separate lines.
- Daystar's button now opens daystar.com/live, its live stream, instead of a
  help page.
- U&Eden's button now opens UKTV's own channels page: U has no Eden page any
  more, so u.co.uk/channel/eden landed on the U home page.
- The U&Eden row no longer says "U app": the channel has no page or shows
  on U, so the row ends at its channel numbers.
- In Spanish, 12 channel labels sat one row too high (Sky History said
  "MysteryX", Shudder said "Warhammer TV" and so on). Each one now sits on its
  own channel, and the guides follow.
- The Channel 4, ITV, QVC and Paramount+ links did not change: they were
  checked from servers in other countries, where all four load.
- Bloomberg's button now opens bloomberg.com/live: the old /live/uk address
  answered 404 on every server that replied.
- The EWTN button stays: ewtn.co.uk is behind a bot check that stopped every
  automated browser I tried, so it could not be confirmed from outside the UK.
- NDTV and ZEE5 were checked from servers in other countries, where both
  load, so both buttons stay.
- All the app, service and download links outside the live TV list were
  checked; all of them load.
- Opening the saved HTML file on a phone no longer shows an Install app button
  that cannot work there: the page says to open the live address to install.
- The install section of both READMEs now says at the top that a saved file
  cannot be installed and that the live web address is needed.
- The install area now checks whether the address can install at all, so a
  copy opened over plain http or as a content: link says where to install
  instead of showing a button that cannot work.
- The install section of both READMEs now ends with a short checklist for
  trying the install on a real phone: button, install sheet, app drawer,
  Settings, offline copy, language and the download.
- On a TV or any screen 1200px wide or more, the "this copy cannot be
  installed" note now hides with the rest of the install area, so the row of
  films stays where it was.
- A short line under the install area now says how to watch on a TV: open the
  address in the TV's browser, or cast the page from Chrome on a phone.
- The watch-on-your-TV line now says the three dots (⋮) instead of a lone
  symbol, splits into three sentences, and is left-aligned on a phone.
- The watch-on-your-TV line ends on a full line at 320px now: "must use the
  same wifi" instead of "must be on the same wifi", so no word sits alone.
- The watch-on-your-TV line balances its lines, so the last line never holds
  one word like "wifi." alone at phone widths. It already filled the text
  column, so nothing was made wider.
- Spectrum TV is on the live TV page now, in the pay-TV list: a US cable and
  streaming service from Charter Communications. The card says plainly that
  it is sold only in the United States and cannot be watched from the UK, and
  names Virgin TV and Sky as the nearest British equivalents.
- The Spectrum TV card now shows on a phone without tapping "More
  subscriptions": it sits with the first cards in the pay-TV list, while the
  other extra cards stay behind the button.
- Added "Fifty Shades of Grey" (2015) to the films with the lights down.
  It is rent only in the UK: Amazon Prime Video, Apple TV Store, Sky Store
  and Rakuten TV (JustWatch UK, checked 9 December 2026).
- Added the other two Fifty Shades films: "Fifty Shades Darker" (2017) and
  "Fifty Shades Freed" (2018), so the trilogy sits together. Both are rent
  only in the UK (JustWatch UK, checked 9 December 2026).
- The three Fifty Shades cards now say which film comes first, second and
  last, so a reader can see the trilogy and its order.
- Shortened those three descriptions so a narrow phone shows the whole text.
- The 18-rated films now show in the normal Films list as well as in the
  18+ shelf. The 18-rated series stay in the shelf only.
- Added four zombie films: "Train to Busan" (2016), "World War Z" (2013),
  "Zombieland" (2009) and "28 Weeks Later" (2007). UK availability checked
  on JustWatch UK, 9-10 December 2026.
- Added four monster films: "Godzilla Minus One" (2023), "Jaws" (1975),
  "Cloverfield" (2008) and "Pacific Rim" (2013). UK availability checked on
  JustWatch UK, 10 December 2026.
- The 18-rated series now show in the normal Telly list as well as in the
  18+ shelf, the same as the 18-rated films.
- No more duplicate cards: the 18+ shelf repeated the 18-rated films and
  series that are now already in the lists, so it is gone. The "18+" chip
  is now a filter for 18-rated titles. Live TV lists each channel once.
- New "Zombie" genre button next to Horror ("Zombis" in Spanish), holding the
  four zombie films: Train to Busan, World War Z, Zombieland and 28 Weeks Later.
- Seven more films that the TV apps have free right now: Hell or High Water,
  Gosford Park, Sound of Metal and The Lady in the Van on BBC iPlayer; The
  Holdovers, Men in Black and Pearl on Channel 4. Checked 10 December 2026.
- The parental controls note now covers adult channels: where they sit on Sky
  and Virgin, why Sky Glass and Sky Stream have none, and how to hide or lock
  them on Freeview, Freely and a smart TV.
- Fixed the English and Spanish adult-channel notes, which were the wrong way
  round in the first publish: English now shows English.
- The channel list has its download button at the top of the section as well
  as at the end, so the CSV for all the TV channels is one tap away.
- Six more films free on ITVX right now: Deadpool, Little Miss Sunshine,
  Educating Rita, Apollo 13, Enemy at the Gates and The Eagle Has Landed,
  taken from the ITVX film pages on 10 December 2026.
- The channel CSV leaves out the adult website rows (four of them), cuts
  the longest cells short, and has a third column with the Sky and
  Freeview numbers.
- The "On your TV" steps now cover Vizio: SmartCast and VIZIO OS have no
  browser and none in the app store, so the page is cast from Chrome on a
  computer, or from the Google Home app on an Android phone.
- The live TV guides now carry the Vizio note too: the set has no browser,
  so the guide is opened in Chrome and cast to the TV. That covers both
  print PDFs, both phone PDFs and both web pages.
- The channel CSV now has a Sky column and a Sky Glass/Stream column, so
  the box numbers and the Glass and Stream numbers stay apart, and every
  regional number keeps its area, e.g. "131, 132 (Scotland)".
- The channel CSV keeps the Freely numbers next to the Freeview ones: the
  last column is now "Freeview / Freely" and reads "671 · Freely 742", so
  a Freely number is never dropped.
- Every channel row Freely carries now shows its Freely number beside the
  Freeview one, e.g. "Freeview 9 · Freely 11": 95 rows, taken from the
  channel list on freely.co.uk. Where Freely only reaches the channel
  through an aerial, the number says "(aerial)". The CSV fills its
  Freeview / Freely column from the same rows, so 100 rows now carry a
  number there in both languages.
- Three channel rows read better: the children's channels now say "Freeview
  205 (streamed) · Freely 353 (aerial)", the That's TV row says "aerial"
  once, and the NHK World Japan and SonLife rows put their Freely number
  beside the Freeview one instead of after the note.
- Legend now shows its Freely number, 38.
- The Great! Player row no longer says aerial and streamed on one line.
- Seven rows that named a Freely number but no Freeview number now name
  both: BBC One 1, BBC Two 2, ITV1 3, ITV2 6, Channel 4 4 (7 in Wales),
  E4 13 and Film4 14.
- S4C (rest of the UK) now puts "Freely 63" first, as the other rows do.
- Great! Mystery now reads "Freeview 50 (5am-3am)", so the time no longer
  looks part of the number.
- Three adult rows now give each number its own word: Xpanded TV reads
  "Freeview 671 (aerial) · Freely 742 (aerial)", not "aerial only" over
  both numbers. Babestation and SmileTV3 read the same way.
- Spanish channel names with an English note in brackets now give the note
  in Spanish, e.g. "S4C (resto del Reino Unido)".
- BBC One, BBC Two, ITV1, ITV2, Channel 4, E4 and Film4 now end with
  "— free", as the other free rows do.
- Spanish Babestation now reads "Babestation (Babenation en Sky)", so
  no English is left in the name.
- CBBC, CBeebies, BBC News, TBN UK, Daystar, Revelation and bctv now end
  with "— free", as the other free rows do. BBC News reads "YouTube — free"
  in place of "YouTube (free)".
- Every free row now ends with "— free": 44 rows changed. Notes about a
  region, an extra number or a missing platform now come before the tag, and
  the six shopping rows read "shopping channel — free". Rows that are free
  only for part of the day, or only on some platforms, keep that note after
  the tag, because a bare "— free" would be wrong there.
- New on the Live TV page: a practice guide. A slider runs from 18:00 to
  midnight, and eight free channels show an invented programme for that
  time; pick a channel to see its whole evening. The section says plainly
  that it is a sample, that no video plays, and that tonight's real
  listings are in the TV guide above it.
- The three music rows that said "free-to-air on Sky Q" now end with
  "— free": NOW 70s / NOW 80s, NOW 90s & 00s / NOW Rock and Clubland TV.
  The Samsung TV Plus note and the NOW XMAS note come before the tag.
- The practice guide on the Live TV page now has twelve free channels
  rather than eight: BBC News, ITV2, More4 and 5USA join the list, each
  with its own made-up evening. The intro now says twelve.
- New channel row: The CW, with the other US networks. It says the
  channel is not carried live in the UK, that its shows turn up later on
  British streaming services, and that the free CW app works only in the US.
- New channel row: AMC. It says the channel closed in the UK on
  28 September 2023, that AMC's UK arm now runs True Crime, Legend,
  Acorn TV and Shudder, and that AMC+ works only in the US.
- New channel row: Hallmark Channel (Hallmark TV). There is no Hallmark
  channel on UK TV, so the row says the films and series come through the
  Hallmark TV add-on on Prime Video, £4.49/mo after a 7-day trial, and that
  Hallmark+ works only in the US. It links straight to the add-on.
- Peacock was already in the list, so its row is refreshed rather than
  repeated: it now reads "Peacock TV", gives the exact date the UK app
  shut (9 January 2024), and adds ITVX to Sky, NOW and Hayu as places its
  shows turn up.
- Rewind TV and That's TV were already listed, so their numbers were
  checked and corrected: Rewind TV now shows Freesat 164 as well, and says
  it is not on Virgin, Sky Glass or Sky Stream. Five related channels are
  new: That's TV 2 (Freeview 65, Freely 45), That's Classics (93, 405),
  your TV (71, 46), Blimey! (86 and 144, Greater Manchester) and
  TV Warehouse (87 and 459, plus Sky 673 and the +1). Every number was
  checked against Freeview, Freely, Freesat and Sky listings.
- New row: Anime-Planet. It is not a TV channel: the row says it is a free,
  ad-supported anime site and app run by fans with licensed episodes, and
  that it has no Freeview or Sky number. It links to the site's watch page
  and to the Android app.

- Channel numbers checked row by row against the Freeview, Freesat and Sky
  lists, then fixed where they were wrong or missing. BBC Three no longer
  says 24 in Scotland, because that number is BBC Four there. BBC Four now
  says 24 in Scotland. 5STAR now says Sky 129 in Scotland. The Sky One row
  is now Sky Showcase, because Sky One became Sky Showcase in 2021; its
  numbers are unchanged.

- New row: BCVHS TV. It is not a broadcast channel: bcvhs.tv plays 56 free
  channels of old American TV, taped off air with the original adverts, from
  the Internet Archive. The row says the times are US Pacific, and that it
  has no Freeview or Sky number. It links to the site; the Fire TV app
  installs by side-load, so the row has no Play Store link.

- New row: Movy (movy.sx). It is not a licensed service: it plays films, TV
  and anime without the rights holders' agreement, and some films are still
  in the cinema. The row says so first, says it is a website only with no
  Freeview or Sky number, and tells the reader to use it at their own risk.
  It has no Play Store link, because there is no phone app. The note under
  the lists now names it as the one exception to "no pirate streams".

- The printable guides were rebuilt from the new list: the two-column
  PDFs, the one-column phone PDFs and the two HTML pages, in English and
  Spanish. They now include Movy and carry a checked date of 11 December
  2026. The site no longer says the print PDF is four pages, because it
  now runs to five.

- Two free services joined the no-sign-up list: The Roku Channel and LG
  Channels. Both are legal and paid for by adverts. The Roku Channel has
  500-plus live channels, films and Roku Originals in the UK, on Roku
  players, compatible Samsung TVs and Fire TV. LG Channels is built into LG
  TVs from 2016 on and has more than 100 channels here. Neither needs an
  account, and neither is a broadcast channel, so they stay out of the
  channel table.

- New row: Crunchyroll (anime, paid). It says where it plays (Sky Glass and
  Sky Stream, phones, tablets and smart TVs) and that it costs from £5.99 a
  month with no free tier since 31 December 2025. It has no Freeview or Sky
  number, because it is not a broadcast channel.
- Rewritten anime note under the late-night section. Cartoon Network has no
  anime block in the UK: Toonami runs on Cartoon Network in the US only, and
  E4's Adult Swim block ended in October 2025. The note now names what UK
  viewers can get: Pokémon Horizons on CBBC at weekends and every series of
  it on BBC iPlayer, plus ten arcs of One Piece on iPlayer.

- Fixed the Spanish guides: the music rows in the Spanish web guide and the
  Spanish phone PDF had channel numbers under each music channel, because
  the builder read the channel list's Spanish lines for the music list. They
  now show their own lines. The closing note no longer lands alone on a
  near-empty last page, so the Spanish phone guide is back to 12 pages.

- New row: Christmas 24 (was Movies 24), placed after Talking Pictures TV. It
  gives the numbers: Sky 312, Sky Glass/Stream 313 and Virgin 419, with the
  +1 versions on Sky 315, Sky Glass/Stream 314 and Virgin 420. It says the
  channel is the winter name of Movies 24, from October to early January, and
  that it comes with Sky and Virgin packages at no extra charge. The numbers
  were checked on 12 December 2026 against Sky's own list for Sky Glass and
  Sky Stream, Sky's satellite guide and Virgin's channel guide.

- The printable guides were rebuilt with the new row, in both languages, and
  now carry a checked date of 12 December 2026.

- The Hallmark row now says where to find the same kind of film in December:
  Channel 5 shows Hallmark-style Christmas films. Hallmark's own films are
  still only on the Hallmark TV add-on on Prime Video in the UK.

- New live row: Scholastic TV (227 channels). A free app, not a live channel:
  Clifford, The Magic School Bus, the original Goosebumps and more, on Roku,
  Fire TV, Apple TV and Android, with adverts.

- The page in the zip's on-the-box/ folder now carries the guides inside it
  too, in on-the-box/guides/. Before, its six guide links pointed at a guides
  folder that was not in that folder, so they ended in a page-not-found
  error. That copy is the one this readme tells you to upload to a static
  host, so its guide links now work on their own, in both languages.
