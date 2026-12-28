# Great Southern trip

An offline trip planner for Perth to Denmark, WA, 2 to 6 January 2027. Plain HTML, CSS and JavaScript with no build step, no accounts and no tracking.

## Using it on the trip

1. Open the link on your phone while you have signal.
2. Add it to your home screen, then open it from there.
3. Wait until it says **Ready offline**. After that it opens with no signal.

Each phone keeps its own ticks, delays, plan changes and notes. Nothing is sent anywhere.

## Changing it

- `data.js` holds the schedule, backup plans, lists, meals, phone numbers and safety notes.
- If you change the starting plan or the wording of a starting list item, raise `REV` in `data.js` and add an `UPGRADE` entry, so phones that already have the app move across.
- After changing any file, change `VERSION` in `sw.js` to anything new. Phones then offer an update the next time they open the app with signal.
- This repository is public. Keep the house address, booking links, surnames and door codes out of it, and type them into Info on your own phone instead.

## Credits

Roads, places and coast © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the ODbL. Wider coastline from Natural Earth. Typeface: Overpass, under the SIL Open Font License (`fonts/OFL.txt`).
