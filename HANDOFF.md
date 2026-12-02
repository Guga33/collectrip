# Collectrip handoff

Last updated: 2 December 2026

## What this is

Collectrip is Guga's travel "collectibles" app. You pick the city you are travelling to, get one ready-made list of places (sights, museums, food, bars, experiences), and tick them off as you visit. A world map fills in with the countries you have been to, and you can compare with friends or travel in a group.

It started as a Prague guide for Guga and his girlfriend Vicky for a 5-6 day trip. Guga wants to grow it into a real product (all countries, App Store later).

- Live app: https://guga33.github.io/collectrip/
- Code: GitHub repo `Guga33/collectrip` (public), served by GitHub Pages from `main`, root folder
- Local folder: `C:\Claude code\collectrip`

It is a home-screen web app, not an App Store app. On an iPhone: open the link in Safari, Share, Add to Home Screen.

## Where things stand

Working and live:

- **Explore tab**: the current city's guide. Compact rows (photo left, text right), tap a row for a sheet with a photo gallery, tip, Open in Maps and More photos. Check circle marks a place collected; unchecking asks for confirmation.
- **Center / Outside / Both** switch, category chips (only the chip row stays pinned while scrolling), All / To go / Collected filter, Must-dos filter.
- **Cities**: Prague (105 places) and Rome (95 places). Each city keeps its own check marks. Chosen in Profile, Your trip (Change city / End trip). With no trip, Explore shows "Where are you travelling?".
- **Chains** section per city (Starbucks, McDonald's and so on): finder only, opens the map with every branch, does not count toward the collection.
- **Map tab**: outline world map, tap a country then "I've been there", search with a clear X, list with flags, "X of 202 countries" and percent of the world. The first check mark in a city marks its country automatically.
- **Group tab**: create a group for the current city, invite with a 6-character code, up to 4 people. Same places for everyone, check marks are personal, you see where the others have been.
- **Profile tab**: photo or initial, name, one Edit button (sheet with name, change photo, remove photo), stats, Friends, Your trip, Account.
- **Friends**: each account has a 6-character friend code; entering someone's code makes you friends both ways. Tap a friend to see their places in the current city, their countries, percent of the world, and whether they are travelling.
- **Travelling dot**: next to "COLLECTRIP" at the top. Green on a trip, gray with no trip. Friends see the same status ("In Rome" / "Not travelling").
- **Accounts**: every phone silently gets a guest account. Google sign-in is switched on (see below).
- **Offline**: the app shell and city data are cached; photos need internet.

## Not verified

- **Google sign-in on a real iPhone.** Verified so far: Supabase reports Google enabled, the sign-in link reaches Google's account chooser with no error, and a simulated return (guest token in the address) merged an account's saved data onto the device correctly. Nobody has completed a real Google sign-in yet. The risk is how an iPhone home-screen app returns from Google.
- **Rome photos were never reviewed.** 89 of 95 places have photos. Prague needed several wrong ones removed by hand, so expect a few wrong Rome food or bar pictures. No photo at all: `da-remo`, `emma`, `forno-campo`, `baccala`, `fatamorgana`, `goccetto`.
- **The gray strip at the top of the iPhone screen** (the status bar area). Colour hints were added (`theme-color` for light and dark, `html` background). Unknown whether that fixed it.
- Nothing has been tested between two real iPhones. All group and friend tests used a simulated second person from this PC.

## Decisions made

- **Home-screen web app first, App Store later.** A native build needs a Mac and Apple's $99/year account, and Apple tends to reject thin website wrappers.
- **Name**: Collectrip. **Logo**: Guga's own hand-drawn smiling pin (`icons/logo.png`), on the peach/lavender gradient he likes. He called it "fun and stupid, we can change it later".
- **Design**: light theme only, modern look, compact rows (he rejected big photo cards), bottom tab bar as a floating pill, green = collected.
- **Photos load from the internet** (Wikimedia Commons, free), not bundled, so the app stays small. Google place photos were ruled out for now: they cost money and need a server.
- **Backend**: Supabase free plan, project "Collectrip EU" in Ireland. A first project landed in Seoul by mistake and was deleted with Guga's OK.
- **No Supabase library in the app.** Auth and data calls are plain `fetch` in `index.html`.
- **The phone is the source of truth for your own check marks.** The server copy exists so friends and group members can see them. On sign-in, server data and phone data are merged (union), never overwritten.
- **Sign-in creates a normal account rather than upgrading the guest account.** Friends and groups made as a guest do not carry over.
- **Privacy rule in the database**: you can read your own rows, and the rows of people who share a group with you or are your friend. Nobody else sees anything.
- **Chains do not count** toward the collection.
- **Profile shows only your own picture.** The early cartoon avatars of Guga and Vicky were removed.
- **Secrets**: the assistant must not handle secrets. Guga pasted the Google client ID and secret into Supabase himself.

## Open questions

1. Does "Continue with Google" work on Guga's iPhone, and does it return into the app or into Safari?
2. Is Guga's phone in Dark Mode, and is the gray status bar strip still there after reopening the app?
3. Which cities come next, and how many? Suggested: start with the 10-20 most visited cities rather than the whole world.
4. Is the hand-drawn logo final?
5. Apple sign-in was requested earlier. It needs Apple's $99/year developer account. Not started.
6. Supabase's free plan pauses a project after about a week without activity. Worth knowing before the trip.

## Next step

Get Guga's result from trying Google sign-in on his iPhone (Profile, Account, Continue with Google), and fix whatever happens on the return trip. That is the top priority: he already lost his data once by deleting the home-screen app before sign-in existed.

After that, in order:

1. Review the Rome photos and remove wrong ones (same method as Prague: a temporary contact-sheet page, then edit `data/rome-photos.js`).
2. Confirm or fix the gray status bar strip.
3. Add more cities.

## How to ship an update

1. Edit files in `C:\Claude code\collectrip`.
2. Bump `VERSION` in `sw.js` (currently `collectrip-v14`). If you add a data file, add it to `FILES` there too.
3. Commit and `git push`. Git credentials are already stored on this PC. The site updates in about 30 seconds.
4. On a phone, the update appears after closing and reopening the app, sometimes on the second reopen.

Local preview: server name `collectrip` in `C:\Claude code\.claude\launch.json`, port 5070. Port 5060 is blocked by browsers.

The home-screen icon on a phone only changes if the app is added again. Deleting the home-screen app wipes that phone's local data and guest account.

## How to add a city

1. Write `data/<id>.js` in the same format as `data/rome.js` (register under `window.CITIES`).
2. Write `tools/photo_queries/<id>.json`: place id, then `[Wikipedia article or null, Commons search text or null]`.
3. Run `python tools/fetch_photos.py <id>`. Wikimedia throttles hard; a city takes 1-2 hours. The script resumes, and only writes the file at the end.
4. Review the photos and remove wrong ones.
5. Add the city to `data/cities.js` with its place count, and add both files to `FILES` in `sw.js`.

## Files that matter

| File | What it is |
|---|---|
| `index.html` | The whole app: styles, markup and code in one file |
| `sw.js` | Offline cache; holds `VERSION` and the file list |
| `manifest.webmanifest` | Home-screen app settings |
| `data/cities.js` | The list of cities offered |
| `data/prague.js`, `data/rome.js` | City guides |
| `data/prague-photos.js`, `data/rome-photos.js` | Generated photo links per place |
| `data/world.js` | Generated country outlines for the map |
| `tools/fetch_photos.py` | Builds a city's photo file from Wikimedia |
| `tools/photo_queries/*.json` | Photo search terms per city |
| `tools/build_world.py` | Builds `data/world.js` from Natural Earth data |
| `backend/schema.sql` | Database tables, rules and group functions |
| `backend/friends.sql` | Friend codes and friendships |
| `privacy.html` | Privacy page (Google requires one) |
| `icons/` | App icons and the logo source |

## Accounts and services

- **GitHub**: user `Guga33`, repo `collectrip`, Pages on.
- **Supabase**: signed up through Guga's GitHub. Org "Guga33's Org", free plan. Project "Collectrip EU", ref `agpcnwxemosclrqeagms`, region Ireland. Site URL set to the live app address. Anonymous sign-ins and manual linking are on. Google provider is on. The database password was generated by Supabase and never seen; it can be reset in the dashboard.
- **Google Cloud**: project `collectrip-516420` under Guga's Google account. OAuth client "Collectrip web", redirect to the Supabase callback, published to production, authorized domain `guga33.github.io`.
- The Supabase publishable key in `index.html` is meant to be public.

## Working with Guga

- Answer first, in plain English. He is not a programmer.
- Ask before anything that costs money.
- He tests on his iPhone and sends screenshots with red circles; check exactly what he circled.
- Preferences he has stated: confirm before unchecking, tabs open at the top, search boxes need a clear X, no unnecessary buttons.

## Version numbers

The number shown at the bottom of Profile goes up by 0.1 per published update (2.3, 2.4, ... 2.9, 3.0, 3.1). It lives in `index.html` ("Collectrip version"). The cache name in `sw.js` (`collectrip-vNN`) is separate and is bumped on every publish too.
