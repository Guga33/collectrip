# Collectrip handoff

Last updated: 3 December 2026

## What this is

Collectrip is Guga's travel "collectibles" app. You pick the city you are travelling to and get a guide. Places with real history or impact are **collectibles**: you can only collect one by standing within range of it. Collecting moves you up a rank ladder, fills your collection, and turns countries green on a world map. You can add friends and travel in a group.

It started as a Prague guide for Guga and his girlfriend Vicky. Guga wants to grow it into a real product (every city, App Store later).

- Live app: https://guga33.github.io/collectrip/
- Code: GitHub repo `Guga33/collectrip` (public), served by GitHub Pages from `main`, root folder
- Local folder: `C:\Claude code\collectrip`

It is a home-screen web app, not an App Store app. On an iPhone: open the link in Safari, Share, Add to Home Screen.

## Where things stand

**Live: version 4.1** (the number at the bottom of Profile), published 2 December 2026. Nothing is waiting to be published; `main` and the local branch `round` are the same. Guga is in Prague for about a week from 3 December and will not be in touch.

- 3.7: rounded rank badges, five redesigned intro cards (small scenes built from real pieces of the app), drawn green diamond on "Collectible" tags.
- 3.8: the strip behind the iPhone clock takes the welcome colour while the launch, intro or welcome screen is up (`html.wel`, theme-color and html background set together; removed when the app starts). NOT confirmed on a real iPhone. An upgraded guide now reloads the app by itself instead of asking to reopen.

- 3.9: the Profile header was broken for anyone without a name (the "empty" class clashed with the centred empty-list style; now "noname"). Google sign-in passes `prompt=select_account`, so it asks which account instead of silently reusing the last one; NOT confirmed on a phone. The Google first name is offered in Edit profile. Guga's own Google account was being asked for a passkey: that is Google's security check, not the app ("Try another way" on Google's screen).

- 4.0: a friend's page shows their whole collection (all cities, grouped by country, with their rank and total), not only the city you have open. Each person's collection summary is saved in a new `profiles.col` field (`backend/collection.sql`, already run) on every sync, so a friend's full collection only appears after that friend has opened 4.0 once; until then the old one-city view shows with a note. Collection lists (yours and a friend's): tapping a place opens a small window with Open in Maps and Find out more; a friend's list has search; countries fold once there are more than 8 cities. Friends see collection dates (Guga was asked twice and did not object). NOT tested between two real phones.

- 4.1: the in-app launch logo is lifted by half the clock-bar height when run from the home screen (`--up`, set in the head script from `screen.height - innerHeight`), because it sat about 3% below the true middle. NOT confirmed on the iPhone.

**Generator (deployment 13):**
- Film search includes TV series; a location no longer needs its own Wikipedia page (position from Wikipedia, then OpenStreetMap by name, then the AI's coordinates with a 500 m circle; over 80 km from the city is dropped).
- "Say it" is empty where English is the everyday language (it used to invent slang).
- Collectibles Wikipedia cannot place are looked up on OpenStreetMap by name, so small towns get more than one or two collectibles.
- Existing guides: one with `v` below 2 gets the film search added once (other places untouched). One with fewer than 3 collectibles and `v` below 3 is written again from scratch, keeping its id. Both happen on first open by a signed-in user.
- Covington, Georgia: the server log showed "upgraded covington-us new film locations 5 of 5", but Guga's phone had not picked it up (the old app needed a second reopen and showed no message). Its guide had only 1 collectible, so 3.8 will rewrite it. Result NOT confirmed by Guga.

What the live app does:

- **First run**: five intro cards (once per phone), then a welcome screen with Continue with Google, Sign up with email, Log in. Nobody gets in without an account. Guest accounts are no longer created.
- **Explore**: the current city's guide. Compact rows, one filter button (Center / Outside / Both, To go / Collected, Must-dos), category chips, a Good to know card.
- **Collectibles**: places tagged `k: 1` carry a green Collectible tag and count toward the collection and rank. Everything else (food, bars, street food) gets a gray "been here" tick that never counts.
- **Location rule**: collecting a collectible or film location asks for the phone's position and only works within range (300 m default, 500 m Prague Castle, 600 m parks and viewpoints, up to 3 km for day-trip towns, 8 km for a national park). Gray ticks and unchecking never ask.
- **Test mode**: tap "Collectrip version" at the bottom of Profile five times. Lets you collect from anywhere. Remove before going public.
- **Film locations**: a category in Explore, grouped by film, with a purple tag and check. Counted separately, not in the rank. Prague has 14 (Mission: Impossible, Amadeus, Casino Royale, Spider-Man: Far From Home), Rome has 17 (Roman Holiday, La Dolce Vita, The Talented Mr. Ripley, Angels & Demons, The Great Beauty, Spectre).
- **Detail sheet**: photos, tip, Open in Maps, More photos, and Find out more (a Google search) on collectibles and film locations. Swipe down to close.
- **Good to know**: quick-fact tiles, swipeable fun facts, phrases with pronunciation, tips.
- **Map**: world map, "To visit" and "Been there" lists, percent of the world.
- **Group**: up to 4 people, invite code behind an Invite button, Leave behind the three dots. Members get a notification when someone collects. Everyone collects for themselves (the leader's "collect for everyone" button was removed).
- **Profile**: rank card (ten ranks, Newcomer to Grand Collector, drawn badges), Collection page (countries, cities, places, with search), friends, current trip, bell for notifications. Edit holds name, photo, Light / Dark / Auto, and Sign out.
- **Any city**: Profile, Change / add city, "Somewhere else?". Type a city, pick from suggestions, and the server writes a guide. Limit: 5 new guides per account per 24 hours. Guides already written appear under "Made by travellers" and open instantly.
- **Dark mode**, cross-fade between tabs and lists, launch screens, bigger icon.

Cities: Prague (hand-written, 56 collectibles) and Rome (hand-written, 49 collectibles) are built in. Milan, New York and Tbilisi were generated.

## Not verified

- **The city generator after its last three upgrades** (collectible tags, coordinates, radius, film locations, new Good to know format, self-repair of older guides). It deploys and answers, but creating a guide needs a Google-signed-in account, which only Guga has. Nobody has confirmed a freshly generated city has collectibles with the location rule, film locations and the new Good to know page.
- **Old generated guides rewriting themselves** (New York, Milan). Should happen in the background on first open by a signed-in user, then a toast asks to reopen. Not confirmed. Check marks in a rewritten city can be lost because place names change.
- **Group "collected" notifications between two real phones.** Tested with throwaway accounts only.
- **Intro cards, welcome screen and email sign-up on a real iPhone.** Tested in the desktop preview and against the server with a throwaway address.
- **Film locations were written from memory.** Most are famous and safe; a few in Amadeus and Spider-Man should be checked online.
- **Rome photos were never reviewed** for wrong pictures.
- **The gray strip at the top of the iPhone and the flicker on closing a sheet.** The dimming layer was reworked twice; Guga has not reported either since version 2.9.

## Decisions made

- **Home-screen web app first, App Store later.**
- **Name** Collectrip. **Logo** Guga's hand-drawn pin, the bigger and thicker version from his Illustrator file, in a softer black (#26262E), on the peach/lavender gradient.
- **Only things with real history or impact are collectible.** Guga's rule: a street food van is not, a historic café is.
- **You must be there to collect.** Places visited before the app cannot be collected; countries on the map can still be marked by hand.
- **Food places keep a gray "been here" tick** that never counts.
- **Everyone collects for themselves.** Existing check marks were kept.
- **Rank badges are drawn in code (SVG), not AI-generated.** Guga rejected the fal 3D set. Top rank is "Grand Collector" (he did not want the word God). Colours climb in one direction: gray, bronze, copper, amber, gold, green, teal, blue, purple, black.
- **Film locations are secondary**: own category, own count, not in the rank.
- **Launch screen**: the iPhone's own launch image is always the light one. Right behind it the app draws its own launch screen in the app's Light or Dark setting. No iPhone app can make the very first image follow an in-app setting.
- **Light is the default look.** Dark only if the person picks it.
- **Email confirmation is OFF in Supabase**, approved by Guga, so email sign-up works instantly. There is no "forgot password" yet.
- **Gemini writes the guides**, using Guga's own Google AI Studio key (free tier). fal has no usable text model. The Claude account's key must not be used.
- **Version numbers** go up by 0.1 per published update (3.6, 3.7 ... 3.9, 4.0).
- **Photos**: Wikimedia only (free). Restaurants mostly have none. Google place photos ruled out for cost.
- **The phone is the source of truth for check marks**; the server copy is for friends and groups. Sign-in merges, never overwrites.
- **Secrets**: the assistant does not type keys or passwords anywhere. Guga pastes them himself.

## Working with Guga

- Answer first, in plain English. He is not a programmer.
- **Show UI changes before publishing** (screenshot from the test copy), and publish only after he says yes. Pushes of unapproved visual changes get blocked by the safety check anyway.
- Ask before anything that costs money. He said fal can be used freely for this project (key in `C:\Claude code\youtube-channel\secrets\fal-key.txt`, 1 cent per image; never the Logo Diffusion key).
- He is short on usage limits: batch work, avoid needless tool calls.
- He tests on his iPhone and sends screenshots or videos.
- Tell him the version number to look for after each publish.

## Open questions

1. Did Covington, Georgia get film locations (The Vampire Diaries) after the generator fix? Waiting for his report.
2. Does a newly generated city come out right? He wanted to add Crema.
3. Should the stars, crowns and diamond inside the badges be softened too?
4. Nicer placeholder tiles for food places without photos (suggested, not decided).
5. Real lock-screen push notifications (possible for home-screen apps, bigger job).
6. "Forgot password" needs an email sender, which needs a domain name.
7. Rename "Made by travellers"?
8. Verify the film locations online?
9. Apple sign-in and the App Store need Apple's $99/year account. Not started.

## Next step

Get Guga's report on Covington after he reopens it (it should say "guide updated", then show Film locations after one more reopen). Then ask him to create one new city (for example Crema) and report whether it has collectibles, the location rule, film locations and the new Good to know page. If it fails, read the Edge Function log (Supabase dashboard, Edge Functions, make-city, Logs); every failure is logged with its reason.

## How to ship an update

1. Edit files in `C:\Claude code\collectrip`. Do visual work on a local branch.
2. Bump the version text in `index.html` ("Collectrip version X.Y") and `VERSION` in `sw.js` (currently `collectrip-v42`).
3. Show Guga a screenshot, wait for yes, then merge to `main` and `git push`. Live in about a minute.
4. The app always checks the server for a new copy, so reopening picks it up.

Local preview: server `collectrip` in `C:\Claude code\.claude\launch.json`, port 5070. It has no real account; fake one in localStorage (`collectrip:session:v1` with `anon:false`) to get past the welcome screen. Server calls then fail with 401, which is expected.

**Patch scripts**: write them to a file with the Write tool and run them. Do not use shell heredocs for Python that contains backslashes or `\u` escapes: the shell eats them, and a failed write once emptied `index.html` (restored with `git checkout`).

**Icon and launch image** only refresh on a phone when the app is removed from the home screen and added again. This is an Apple limit.

## How to add a hand-written city

1. `data/<id>.js` in the format of `data/rome.js`. Mark collectibles with `k: 1`.
2. `tools/photo_queries/<id>.json`, then `python tools/fetch_photos.py <id>` (slow; Wikimedia throttles).
3. `tools/coords/<id>.json` for overrides, then `python tools/fetch_coords.py <id>` to add `g: [lat, lng]` and `r` to every collectible and film location.
4. Film locations: add to `tools/add_film.py` and run it, then run `fetch_coords.py` again.
5. List it in `data/cities.js` and in `FILES` in `sw.js`.

## Changing the city generator

The code is `backend/functions/make-city/index.ts`. To deploy: open Supabase dashboard, Edge Functions, make-city, Code, replace the editor contents, Deploy. From Chrome this was done by copying the file to the clipboard and pasting into the editor. There is a health check: POST `{"diag":true}` with any signed-in token lists which Gemini models answer. It uses quota, so run it sparingly.

How it works: three Gemini calls in parallel (sights, food plus Good to know, film locations), newest Flash model first with a Lite fallback and time limits, then Wikipedia lookups for photos and coordinates. A place is collectible only if the AI marked it and its coordinates were found. Guests are refused. Limit 5 per account per day.

## Files that matter

| File | What it is |
|---|---|
| `index.html` | The whole app: styles, markup and code |
| `sw.js` | Offline cache and version |
| `data/cities.js` | Built-in cities |
| `data/prague.js`, `data/rome.js` | Hand-written guides with collectible tags, coordinates, film locations |
| `data/*-photos.js` | Photo links per place |
| `data/world.js` | Country outlines |
| `splash/` | iPhone launch images (13 sizes, light) |
| `icons/` | App icons |
| `tools/fetch_photos.py`, `tools/fetch_coords.py`, `tools/add_film.py` | Data builders |
| `tools/brand/` | Icon and launch image scripts |
| `backend/schema.sql`, `friends.sql`, `notify.sql`, `cities.sql`, `collection.sql` | Database set-up, in that order |
| `backend/functions/make-city/index.ts` | The city generator |
| `privacy.html` | Privacy page |

Preview images shown to Guga are in `C:\Claude code\collectrip-previews` (not in the repo).

## Accounts and services

- **GitHub**: user `Guga33`, repo `collectrip`, Pages on.
- **Supabase**: project "Collectrip EU", ref `agpcnwxemosclrqeagms`, Ireland, free plan. Google and email sign-in on, email confirmation off, anonymous sign-ins still enabled on the server but unused by the app. Edge Function `make-city`. Secret `GEMINI_API_KEY` set by Guga. New tables need an explicit grant to `service_role`. One throwaway test user (`collectrip.test...@example.com`) and several anonymous test users exist. The free plan pauses after about a week without use.
- **Google Cloud**: project `collectrip-516420`, OAuth client "Collectrip web".
- **Google AI Studio**: Guga's Gemini key. It was pasted into the chat once; suggest he replaces it some time.
- **Open-Meteo**: free place search for city suggestions, no key.
