# The new State Archives site fills the memorial's 1919-23 gap and adds an 1871 colliery map

Six agents searched the Pennsylvania State Archives' new **PA Digital Archives** site (https://oa-psa.libnova.com/, launched 2026-12-15) on 2026-12-19. Its two best finds are documents, not photographs. The first is the state's handwritten **Registers of Mine Accidents**, now online. One roll, 1918-1924, lists about 390 deaths at map collieries in 1919-1923 that are not in `data/memorial.json`. That five-year stretch currently relies on newspapers and has only 4-16 names a year. The second is **Strauch & Cochran's 1871 "Map of the First and Second Anthracite Coal-Fields"**. It plots every colliery as a numbered dot, and its table gives each one's 1870 operator, land owner and tons shipped. It is 12 years older than the 1883 sheets the site uses. For photos the haul is thin. The only colliery photos on the site are the MG-213 postcard collection, and the cards that name a map colliery (Cameron, Luke Fidler, Potts, Bast, Gilberton Water Shaft, Mount Carmel) are already on the map. Four new colliery postcards turned up: Locust Summit, a breaker near Locust Dale, and Vulcan and Park Place, which are not on the map. So did about 20 general mining-scene cards with no named colliery, and some exact postmark dates that tighten existing photo credits.

Detailed notes from each agent are in `research_notes/PA Digital Archives sweep/`.

## How the site works (for next time)

- It sits behind a Cloudflare check. Only a real browser passes; plain requests get a 403. Tick the box once in Chrome, and Claude in Chrome can then work in that session.
- Search: `https://oa-psa.libnova.com/browse?q=must,any,contains,<term>&limit=100`, with `&page=N` for further pages. Items are at `/view/<id>`. Images are IIIF: `/iiif/3/<fileid>/full/^1400,/0/default.jpg`. A crop is `/iiif/3/<fileid>/pct:x,y,w,h/1800,/0/default.jpg`.
- Sometimes a search fetched from a script returns an empty page that looks like zero results. Reload before trusting a zero.
- None of the microfilm (about 3,000 rolls) has searchable text. You find a roll by its title and read it frame by frame.
- Rights on every item seen: "Commercial use of this image requires permission and may be subject to a fee." Credit form: "Pennsylvania State Archives, MG-213 Postcard Collection" (or the record group and series).
- The catalog "Date" on a postcard is its **postmark** date, not when the photo was taken.

## 1. Memorial: 1919-1923 accident register

**Done (2026-12-19):** every fatal page was re-read in full, both halves. That added 402 names to `data/memorial.json` (1919: 103, 1920: 79, 1921: 92, 1922: 41, 1923: 87) under the new source key `RA`, and applied 40 corrections to existing rows. The newspaper spelling of each name is kept; the register's date, age, colliery and job (where blank) are used, and the register's spelling goes in the note. The per-year working files are `research_notes/PA Digital Archives sweep/memorial-19xx.json`, which also list the skipped entries. 46 names are marked "Name partly illegible in the register". Peter Ewasko (1923) is left out because the register calls his death "Not a mine accident".

**1918 (added the same day):** the 1918 fatal pages are at the start of the roll, not before image 119: Fenton image 10, Lamb 14, Reid 19, Evans 25, Friel 29. They added 61 names. The 37 people the memorial already had for 1918 come from the inspector's printed report, so their dates and details are kept, and 23 of them get a note where the register differs (a date, an age, a spelling, or Dugan's colliery, which the register gives as "Sioux No. 3"). Thomas Blass (Morea, 1918-04-15) is not on Fenton's fatal list; he may be in a district on Roll 3587. Image 15 (IIIF 800848) will not load.

**Zelinskie:** his row is written at the foot of the 1921 Reid page, after December entries, with "See note" in place of a check mark. The only years in it are in the note: missing Sept. 21, 1923, body found in the Locust Spring Colliery Mar. 11, 1924. He is neither on the 1923 Reid page (image 482) nor on the 1924 Reid page (Roll 3589, image 43). He is entered under 1923-09-21. Roll 3589 (1924-1929) is https://oa-psa.libnova.com/view/536687, image N = IIIF 801953+(N-1).

**Source:** Pennsylvania State Archives, RG-45 Department of Mines and Mineral Industries, Series 14, Registers of Mine Accidents for the Anthracite Districts, Roll 3588 "1918 (Continued)-1924", https://oa-psa.libnova.com/view/535569.

- The register runs by year, then by inspector district. The first page of each district-year lists the fatal accidents. Five districts cover the map: Fenton (Mahanoy City), Lamb (Shenandoah), Reid (Centralia/Ashland), Evans (Mount Carmel) and Friel (Shamokin).
- New names transcribed by year: 1919, 101; 1920, 77; 1921, 89; 1922, 38; 1923, 84. There are no deaths between April and August 1922, the months of the 1922 strike.
- **Spot check:** I compared the first 33 rows of two 1919 pages (images 119 and 122) with the scans. Every name, age, date and colliery the agent recorded matched the scan. It skipped one row, a Tunnel Ridge death on 17 June 1919 at age 46, which is probably the memorial's "Peter Reginus". Names marked "?" are uncertain readings and need a look at the image before they go on the site.
- **New disaster:** a gas explosion at **Richards Colliery on 26 June 1923** killed 5; the register gives the cause as "lighting cigarette" (image 487).
- **Corrections to existing memorial entries (check them):**
  - Thomas Allen (Scott) died 1921-01-20, not 1920.
  - Alex Gorski (Greenough) died 1921-12-24; his partner John Coloski is also listed as killed.
  - "Michael Dais, Sioux" is listed as Frank Daia(?) at Sayre.
  - Four more probably-same-man entries have different spellings or dates.
- **Decision needed:** about 30 deaths are recorded at Lehigh Valley's "Park (Primrose)" workings. Should they count under `primrose-colliery`? They are listed separately in the notes and not yet assigned.
- **Same series, other years:** Rolls 3586-3592 cover 1899-1972. Narrative fatal-accident reports for 1936-1974 (RG-43, rolls 6483-6488) could add causes to names already in the memorial.

## 2. Strauch & Cochran map, 1871

**Source:** Pennsylvania State Archives, RG-17 Land Office, Map Books (RG-017-YBCC-452), https://oa-psa.libnova.com/view/1102872. Sheet 2, the western half with the table, is IIIF image 1369276.

I read the table's Middle Mahanoy, West Mahanoy, Shamokin and West Shamokin blocks myself. The agents' readings of operators and tonnages match the scan, with one fix: Reliance's operator is printed "Mt. Carmel L. M. C. Co.", not "I. M. C. Co.".

What is genuinely new. I checked against each colliery's full history text, not only its operator field:

- **1870 shipments for about 50 map collieries.** For example:
  - Cameron (John Haas & Co.): 132,411 tons, the largest in the Western Middle field.
  - Colorado No. 1 (Philadelphia Coal Co.): 123,550.
  - Hazle Dell (C. F. Norton & Co.): 90,786.
  - Thomas (Thomas Coal Co.): 70,919.
  - Trevorton (J. E. Rathbun & Co.): 70,288.
  - Stuartville / Mount Carmel (Wm. Montelius): 69,846.
  - Shenandoah City (Jas. Neill, trustee): 59,975.
  - Big Mountain (J. B. Langdon): 56,600.
  - Buck Ridge (May, Patterson & Bro.): 57,269.
  - Luke Fidler (Burnside C. & I. Co.): 46,760.
  - Reliance: 45,513.
  - Centralia (J. M. Freck): 41,591.
  - Locust Gap (Graber & Kemble): 38,285.
  - Continental: 37,653.
  - Burnside (S. Bittenbender): 37,560.
  - Henry Clay No. 1 (Robertson, Guiterman): 36,970.
- **Continental:** the operator is Goodridge & Audenried in 1870. The project has Robert Gorrell for 1863-1878, so Audenried was involved well before 1878.
- **Reliance:** "Mt. Carmel L. M. C. Co." is both operator and land owner in 1870. The project has Baumgardner from 1867, and the Locust Mountain Coal Co. as the inspector's 1871 operator. These need reconciling.
- **Hazel Dell:** C. F. Norton & Co. was operator by 1870. The project says "Gorrell & Norton (by 1873)".
- **Bancroft/Pioneer:** Ellringham & Patterson, with its tonnage counted in the Tunnel colliery's.
- **Earlier names, settled by finding the dots on the map (added to the entries):** "Thomas" (No. 39) is Kehley Run; "Miller & Maize" (No. 38) is Stanton; "Girardville" (No. 44, J. J. Conner & Son, "now Agard & Moodie") is the forerunner of Hammond, with an adjoining "Mc Michael" (No. 45); "Shenandoah" (No. 22, Knickerbocker Coal Co., 32,535 tons) is Knickerbocker. Preston Nos. 1-4 shipped 91,060 tons together. Boston Run's figure is 67,580. Bear Valley's is 41,19x, last digit probably 6, so it is left out. In all, 54 entries now carry the map's 1870 facts.
- **Not new (the history text already has them):** Buck Ridge's May, Patterson; Luke Fidler's Burnside Coal Co.; Turkey Run's Haas (the project already cites Munsell: opened by Haas, Brennizer and Johnson); Big Mountain's Langdon.
- **Collieries on the map sheet that are not in the project:** Eagle No. 2, A. S. Wolf, Coal Ridge No. 2, Lady Franklin, Ben Franklin, Green Ridge, Caledonia, Daniel Webster, Lambert, Royal Oak, Clinton, Franklin, Merriam, Hannum and others.

## 3. Photos

### New, for map collieries

| Colliery | Item | Date | View | Note |
|---|---|---|---|---|
| Locust Summit Central Breaker | "World's Largest Anthracite Breaker", Albertype card | postmarked 1931 | https://oa-psa.libnova.com/view/1186039 | Caption claims "more than 16,500 tons" a day, against 12,000-15,000 in the entry. Company publicity. |
| Probably Locustdale (Potts) | "Coal Breaker near Locust Dale, Pa.", E. S. Barron no. 3927 | probably before 1907 | https://oa-psa.libnova.com/view/1142622 | Colliery not named. Caption it "near Locust Dale" unless it can be matched to known Potts views. |

### New, not on the map

| Item | Date | View |
|---|---|---|
| Vulcan Colliery, Mahanoy City (F. M. Kirby card, wooden breaker) | postmarked 1912-09-09 | https://oa-psa.libnova.com/view/1195595 (back 1195291) |
| "View of Park Place Breaker" (Park No. 2, Lentz era; not Copley) | received 1906-08-10 | https://oa-psa.libnova.com/view/1195601 (back 1195301) |
| "Valley Slope, Shamokin" (8 miners on a mine car at a slope mouth) | undated | https://oa-psa.libnova.com/view/1185697 |

### General mining scenes, no colliery named (MG-213)

- **Shamokin:**
  - Breaker boys at work: 1185665.
  - Picking coal from a culm bank, 1907: 1185661.
  - Digging coal from a creek during a strike: 1185679.
  - Mine cave-in: 1185653.
  - Mine hospital, 1918: 1185589.
  - "High Kicker" mule cartoon: 1185695.
- **Ashland:**
  - Coal breaker: 1195565.
  - Mine tunnel entrance: 1195567.
  - Breaker boys at dinner hour: 1195569.
- **Shenandoah:** bringing mules out of the mines: 1195795.
- **Other:**
  - Mahanoy Plane, 1910: 1195557.
  - A Schuylkill County card titled only "Breaker", 1907: 1195635.

### Credit and date fixes for photos already on the map

- **Gilberton Water Shaft:** the back (1195295) is postmarked Mahanoy City, 27 May 1907. Change "early 1900s" to "postmarked 1907".
- **Mount Carmel breaker 0101A (1185631):** the archive's 1907-01-21 is a postmark. Change "about 1905" to "postmarked 1907".
- **Cameron 0127:** Albert M. Deichler, Lancaster, publisher; divided back, so printed after 1907. **0126:** F. M. Kirby & Co. **Luke Fidler 0123:** Deichler.

## 4. Other leads, not yet read

- **RG-43 Coal Industry Environmental Studies, Roll 7751: read (2026-12-19).** The breaker cards (images 1404-1568, all inspected Oct.-Nov. 1964) and the Schuylkill and Northumberland dust surveys (1958-60) were read in full; see `research_notes/PA Digital Archives sweep/plant-cards.md`. Added to the map: St. Nicholas breaker work stopped by Nov. 1964; Glen Burn run by the Gap Anthracite Co. (Michael Farrell) in 1964, and about 560 men in 1959; Morea's 1964 breaker built around the older one; Maysville No. 1 and No. 2 head counts in 1959. The other counties' dust surveys (images 113-849) were not read.
- **RG-30 State Police Troop C (Pottsville) reports, 1918-27** (e.g. /view/254139). Probably strike-duty accounts.
- **RG-66 mine foreman certificate books, 1886-1968, and miners' certificate cards.**
- **RG-14 Second Geological Survey working papers**, including the Ashburner notebooks.
- Not on the site yet: the Reading Company and PRR records, aerial photographs, MG-281/218/219 photo collections, and the 1902 Strike Commission. PHMC says maps, photographs and negatives are being added over time, so a repeat sweep in a few months is worth doing.

## Repeat check, 2026-12-20

Ran 54 mining and town terms (colliery, breaker, coal mine, culm, slope, shaft, washery, mule, the coal companies, and every Western Middle town plus the other anthracite towns), with up to 600 results each: 2,582 items, 771 with a mining word in the title. Nothing new for the map's Western Middle field. The ~270 mining items not recorded above are all outside the map's area:

- **Northern field (Scranton, Wilkes-Barre, Nanticoke, Pittston, Peckville):** about 40 breaker and mine cards, including Oxford, Bellevue, Mount Pleasant, Green Ridge, West End, Old Forge, Maltby, Hollenback No. 2, Prospect, Woodward, Truesdale, Nanticoke Nos. 5 and 7.
- **Eastern Middle (Hazleton):** Hazleton Shaft, No. 40, Hazle Mines breaker.
- **Southern field:** Pottsville (pay day, breaker boys, tunnel, mountain slope, setting props), Tamaqua (Breaker No. 5, dumping culm), New Philadelphia, Jim Thorpe, Lykens (Susquehanna Colliery shaft), Wiconisco (Short Mountain Slope), Williamstown (No. 2 Shaft).
- **Records already listed as leads:** fatal accident reports 1938-1974, mine foreman and assistant foreman certificate books 1886-1923, miners' certificate cards.

Shamokin's 13 town views not checked before (IIIF 1453936-1453981, 1459617) show no identifiable colliery; "South End" (1185767) has culm banks in the distance.

**Added (2026-12-20):** the Locust Summit card (1186039) and the Locust Dale breaker card (1142622, on the Potts entry as "probably Potts") are on the map. The other 83 mining cards (Northern, Eastern Middle and Southern fields, plus Shamokin, Ashland, Shenandoah, Mahanoy City and Vulcan/Park Place scenes with no map colliery) are in the database only, through `anthracite-database/tools/extra_photos.json`, each linked to its town (GNIS place); the "Schuylkill County, Breaker" card has no town.

**Image access:** `/iiif/manifest/<view id>` gives the image's IIIF v2 id; images are `/iiif/2/<id>/full/760,/0/default.jpg`.

## Searched, nothing new

No hits that weren't already used, for any of these:

- **Mahanoy City area (20):** St. Nicholas, Maple Hill, Primrose, Morea, New Boston, North Mahanoy, Schuylkill, Mahanoy City, Tunnel Ridge, Elmwood, Boston Run, Suffolk, Bear Run, Knickerbocker, Ellangowan, Glendon, West Lehigh, Copley, Hartford, Yatesville.
- **Shamokin and Coal Township:** Glen Burn, Big Mountain, Burnside, Bear Valley, Buck Ridge, Greenback, Henry Clay, Sterling, Hickory Ridge, Hickory Swamp, Maysville, Enterprise, North Franklin.
- **Mount Carmel, Kulpmont and Centralia:** Kulpmont, Marion Heights, Natalie, Alaska, Scott, Sioux, Midvalley, Greenough, Old Diamond, Al-Mar, Montana, and the Centralia mine fire.
- **Labor:** Molly Maguires, coal and iron police, and National Guard deployments.
- **Shenandoah, Girardville and Ashland:** most collieries returned nothing. The notes list them.
