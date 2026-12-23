# Alaska Colliery: maps, site and water

Evidence marks: **READ** = I opened the map, photograph or page image (or original page text and image). **OCR** = extracted text only. **SNIPPET** = search summary only. **DATA** = government GIS attribute table, not a document. **NOTES** = taken from earlier project notes, not rechecked. (?) = uncertain reading.

Coordinates from georeferenced sheets are good to about 15-30 m unless stated.

Map links:
- PDF: `https://www.pasda.psu.edu/minemaps/Map_Repository/DEP_Pottsville/PDF_Images/<sheet>.pdf`
- Sheets with no PDF there (BMSA_0008 to 0011, EPCAMR_016014 and 016017) were read through the Mine Map Atlas map service. Sheet index: https://apps.pasda.psu.edu/arcgis/rest/services/MineMaps/MapServer/2

---

## NEW FACTS

### 1. An aerial photograph shows the working plant on August 14, 1938 (READ)

- PennPilot frame **AQO 43-74**, printed date 8-14-38: https://www.pasda.psu.edu/pennpilot/era1940/northumberland_1939/northumberland_1939_photos_tif/northumberland_081438_aqo_43_74.tif
  - Crop for the whole site, in pixels of the full TIFF: left 2500, top 900, right 4600, bottom 2650. Plant and village only: 3550, 1150, 4400, 1750.
  - The next frame, AQO 43-75, shows it too: same address with `_75.tif`.
- Visible:
  - a tall building with a long shadow astride the tracks just west of the shaft, with rows of railroad cars south of it
  - the engine-house group, shops and timber yard
  - parked cars beside a long white building
  - the station area on the main line
  - the village east of the railroad loop
- There is no breaker on the old breaker site. The tracks to the cleaner cross it.
- **Why the earlier 1939 search failed:** frames AQO 93-35 and 93-36 (January 7, 1939) lie mostly west of the plant, although the index puts their centres near it. AQS 88-105 and 88-106 (May 31, 1939) are also too far west. The 1938 frames sit in the folder named 1939.

### 2. The site's unsourced overhead photograph is identified (READ)

- `photos/alaska-aerial-overhead.webp`, now credited "Original source unknown", is a crop of **USDA frame AQO-2W-23, June 8, 1959**: https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_tif/northumberland_060859_aqo_2w_23.tif
- Matched by computer at identical scale and no rotation (correlation 0.976). The crop starts near pixel 1083, 2187. The neighbouring frame AQO-2W-24 matched less well (0.73), and by eye it shows small differences.
- The margin of the frame reads 6-8-59 and AQO-2W-23.

### 3. What stood when: aerial photographs and USGS maps (all READ)

| Date | Source | What it shows |
|---|---|---|
| 1889 | USGS Catawissa 15-minute, dated 1889, reprinted 1954 | "Alaska" named. Railroad loop, a large building by the line and a scatter of houses on the east side |
| Aug 14, 1938 | AQO 43-74 | Working plant, tracks full of cars, village |
| 1944 | USGS Mt. Carmel 7.5-minute, "Mapped 1944", edition of 1947 | Plant inside the loop, labelled "Alaska". Village labelled "Mt Carmel Junction" |
| Aug 14, 1950 | AQO-3F-128 | Plant at work: cleaner, railroad cars, dozens of parked cars. Village standing |
| 1955 | USGS Mount Carmel 7.5-minute, "Culture revised 1955" | Plant and village still drawn |
| June 8, 1959 | AQO-2W-99, 2W-24, 2W-23 | **Cleaner gone** and its tracks lifted. Engine-house group, long white building, shops and depot still stand. **Village still stands**, roughly a dozen roofs. Refuse banks being dug over |
| Oct 18, 1969 | AQO-8KK-116 | **Village gone**, with a fresh strip pit across its ground. Water-filled pit in the north of the loop. Three factories along the road to the north |
| 1969 revision | USGS Mount Carmel, photorevised 1969 | Village buildings removed, stripping and pond added |
| Aug 12, 1971 | AQS-2MM-243 | Larger pond. One or two small buildings left. Brush spreading over the plant ground |
| 1974 revision | USGS Mount Carmel, photorevised 1969 and 1974 | Railroad labelled Conrail. A few buildings still drawn |
| 1977 | USGS orthophoto quadrangle | Pond, strip pits, no plant that I can make out |
| 2018-20 | State imagery and LiDAR | See section 8 |

Limits:
- The cleaner came down between August 1950 and June 1959.
- The village was cleared between June 8, 1959 and October 18, 1969. BMSA_0015 has three dwellings still hatched east of the loop, on a sheet with strip-cut dates of 1962-63, but that base plan may be older.

Links:
- 1950 (zip): https://www.pasda.psu.edu/pennpilot/era1950/northumberland_1950/northumberland_1950_photos_tif/northumberland_081450_aqo_3f_128.tif.zip . Crop: 3797, 5577, 5656, 6803
- 1959: https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_tif/northumberland_060859_aqo_2w_99.tif . Crop: 4548, 4548, 6486, 5933
- 1969: https://www.pasda.psu.edu/pennpilot/era1970/northumberland_1969/northumberland_1969_photos_tif/northumberland_101869_aqo_8kk_116.tif . North is to the right; turn it 90 degrees anticlockwise. Crop before turning: 4600, 4600, 7200, 7400
- 1971: https://www.pasda.psu.edu/pennpilot/era1970/schuylkill_1971/schuylkill_1971_photos_tif/schuylkill_081271_aqs_2mm_243.tif . Crop: 1900, 400, 3900, 2000
- USGS maps, base `https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/`:
  - `62500/PA_Catawissa_172822_1889_62500_geo.pdf`
  - `24000/PA_Mt%20Carmel_171657_1947_24000_geo.pdf`
  - `24000/PA_Mount%20Carmel_171586_1955_24000_geo.pdf` (1955)
  - `24000/PA_Mount%20Carmel_171588_1955_24000_geo.pdf` (photorevised 1969)
  - `24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf` (photorevised 1969 and 1974)
  - `24000/PA_Mount%20Carmel_171590_1977_24000_geo.pdf`

### 4. No breaker replaced the one burned in 1926, as far as maps and photographs show (READ)

- BMSA_0010, 0012_A/B and 0015 draw a building labelled **"Cleaner"** directly west of the shaft, about 40.7834, -76.4389, with tracks running under it on an embankment that crosses the old breaker site.
- The old breaker is marked destroyed by fire April 17, 1926 on EPCAMR_016014 and BMSA_0012_A.
- No sheet I opened draws a later breaker. The 1938 and 1950 photographs show the cleaner in that spot and no second large structure.
- **Inference, not a document:** the 1931 grading work probably led to this cleaner and its track embankment, not to a new breaker. Nothing I read gives the cleaner's building date.

### 5. Mine water

**Reed, Beard and Growitz, USGS Water-Resources Investigations Report 85-4038** (READ, printed pp. 33, 34 and 37): https://pubs.usgs.gov/wri/1985/4038/report.pdf

- Water passes west from Reliance into Alaska through breached barrier pillars. Alaska is joined to Enterprise and Excelsior the same way (p. 37).
- The main outlet is the overflow of the **Excelsior** strip pit. It drains Reliance, most of Alaska, and the east parts of Enterprise and Excelsior: 5.1 square miles (p. 37).
- Overflow in April 1975: 13 cubic feet a second (about 5,800 gallons a minute), at an altitude of 970 ft. Table 10 gives April 18, 1975; pH 4.9; 44 mg/L iron; 1.5 tons of iron a day (pp. 33, 37).
- Alaska also has its own small seep at 40°46'56", 76°26'50": 0.1 cubic foot a second, pH 2.7, 5 mg/L iron, April 17, 1975 (p. 33).
- Reliance and Alaska together may hold about 6,000 acre-feet, which is about 2 billion gallons. The report calls the volumes unknown and offers this as a rough estimate (p. 37).
- Closure years: Alaska 1954, Reliance 1953, Enterprise 1935, Excelsior 1935. Lowest mine void at Alaska: 450 ft above sea level (p. 34).
- Alaska borehole NU-150 (state No. 33): ground 1,077 ft, bottom 853 ft; water between 991 and 1,015 ft from December 1975 to December 1977 (p. 34).
- These four mines are **not** in hydraulic connection with the eight mines the report treats before them in the Mount Carmel group. Table 10 lists Scott and Natalie in the same Mount Carmel area, but I did not read the passage that names the eight.

**Goode and others, USGS Scientific Investigations Report 2010-5261** (READ, printed pp. 17, 50, 53): https://pubs.usgs.gov/sir/2010/5261/support/sir2010-5261.pdf

- Alaska: closed 1954, deepest mining **474 ft** above sea level, area **2.48 square miles**, grouped in the "Maysville-Corbin" unit (p. 17).
- Borehole NU 150 at 40.7800, -76.4468: water averaged 1,004 ft, range 992 to 1,030 ft (p. 53).
- Alaska Mine seep (SR11), 40.7822, -76.4474, altitude 1,060 ft: 0 to 0.25 cubic foot a second in 1999-2001 (p. 50).
- Excelsior pit overflow (SR12), 40.7738, -76.4934: 7.2 to 14 cubic feet a second (p. 50).

**Shamokin Creek Watershed TMDL, prepared for Pa. DEP** (OCR, PDF p. 21): the Excelsior overflow takes water from Reliance, Alaska, Enterprise and Excelsior-Corbin and nearly doubles the flow of Shamokin Creek where it enters. https://www.dep.state.pa.us/dep/deputate/watermgt/wqp/wqstandards/tmdl/Shamokin_TMDL.pdf

**From the mine maps:**
- Concrete dam 8 ft thick (?) placed in a rock hole at the north barrier August 19, 1940, 127 cubic yards, about 40.7894, -76.4534 (BMSA_0012_A, READ).
- Concrete dam 3 ft 6 in thick with a door, February 1941, about 40.7797, -76.4461 (BMSA_0011, READ).
- Barrier lines: 50 ft against the Mineral Railroad and Mining Co. on the north; 100 ft (?) against Enterprise; "100 ft pillar between Alaska & Reliance" (READ).
- Water 992.0 ft in Reliance Shaft, May 1, 1964 (BMSA_0013); 1,005.8 ft on April 14, 1975 (BMSA_0018) (NOTES).

**What this means at the shaft (my arithmetic):** the collar is at 1,119.2 ft and the average water level in NU-150 is 1,004 ft. If the shaft stands at the same level, water is about 115 ft below the collar and the whole shaft level (about 835-860 ft) is flooded. The 1985 report warns that borehole levels here may not equal the level in the mine.

**Locust Gap:** the 2010 report puts it in a separate unit (p. 17). I found no statement about an Alaska-Locust Gap barrier.

### 6. Map sheets that cover Alaska

| Sheet | Title and vein | Dates seen | Mark |
|---|---|---|---|
| BMSA_0001 | "Alaska Coll'y", Four Foot vein, blueprint | none read | READ |
| BMSA_0002, 0003, 0018 | Cross-sections; tracing of April 17, 1975 | water note April 14, 1975 | NOTES |
| BMSA_0004 | "Cross Section on line through No. 2 Underground Slope, 3500 ft west of shaft", John F. Bevan, Div. Engr., Shamokin | **Dec 29, 1909** | READ |
| BMSA_0005, 0006, 0020 | Surface and stripping, sheets 2-4 of 4 | June 18, 1963 to May 5, 1964 | NOTES |
| BMSA_0007 | "Buck Mtn. Vn. North End" | second mining 1935-48; latest July 26 or 28 (?), 1948 | READ |
| BMSA_0008 | "Nos. 8 & 9 Veins" (Mammoth) | latest date not read | READ |
| BMSA_0009 | "No. 9 Vein" (Mammoth) | latest **second mining Feb 1954**; Aug 13, 1953 | READ |
| BMSA_0010 | "No. 8 Vein" (Mammoth) | latest **second mining Feb 1954**, beside the shaft pillar | READ |
| BMSA_0011 | "Skidmore, Buck Mtn. Vn." | Feb 5, 1954 (?) heading; second mining Feb 1953 | READ |
| BMSA_0012_A, _B | "No. 9½ Vein" (Four Foot), July 10, 1922, A. R. Harris | second mining Jan 1928, Mar 1931, Mar and Sept 1934 | READ |
| BMSA_0013 | "No. 10 Vein" (Holmes) | latest date not read | NOTES |
| BMSA_0014 | "Holmes Vein", blueprint | none read | READ |
| BMSA_0015 | "Alaska Coll'y 1 of 4", surface and stripping | cuts June 6, 1962 to June 4, 1963; note July 23, 1963 | READ |
| BMSA_0016, 0017 | See `reports/Al Mar deep dive and photos.md` | | NOTES |
| BMSA_6479-002 | Torn blueprint, no title legible; state table says Excelsior seam, last mined Aug 21, 1945 | | READ, DATA |
| EPCAMR_016014-01, -02 | "Map of the Outside Improvements ... at Alaska Colliery" | Sept 7, 1909 to 1936 | READ |
| EPCAMR_016017-01 to -04 | Surface sheets from Reading film W029 (read -02 and -03) | not titled in the part I read | READ in part |

- Second mining in both Mammoth splits in February 1954 fits a closing date of April 30, 1954. It continued close to the shaft pillar.
- Bureau of Mines Information Circular 8519 (August 1971) lists Alaska as film group **W029**, which matches the EPCAMR film numbers (OCR, PDF p. 14): https://stacks.cdc.gov/view/cdc/206240/cdc_206240_DS1.pdf

### 7. Openings, levels and plant from the maps (READ)

**Openings**

| Opening | Position | Details and dates |
|---|---|---|
| Main shaft | 40.7836, -76.4384 | Collar 1,119.2 ft; shaft-level landing about 834.6 ft, or 285 ft down |
| Air shaft and 18-ft force fan | 40.78551, -76.43869 | Top 1,126.5 ft |
| Second air shaft, 18-ft fan, near No. 2 slope | 40.7856, -76.4518 | Also state mine-entry record 7119 |
| No. 1 slope | engine house 40.7825, -76.4462 | Top about 859 ft; extension dated Nov 16, 1908; down to about 695 ft |
| No. 2 slope | head about 40.7854, -76.4520 | Head about 880 ft; pitch 35 degrees (?) |
| No. 3 slope | about 40.7789, -76.4588 | Power borehole and 2,300-volt line |
| No. 4 slope | basin near 40.780, -76.459 | Down to about 502-508 ft |
| No. 12 plane | about 40.7832, -76.4596 | Electric hoist; Dec 3, 1920 and Jan 17, 1921 |
| Tunnel to Buck Mountain | not fixed | Oct 31, 1906 to June 19, 1907 |
| Main haulage tunnel, shaft level | under the shaft-to-breaker ground | Mar 1922 to Feb 1923 or 1924 (?) |
| Second haulage tunnel | northwest | Jan to Aug 1927 |

- **All four numbered slopes are inside slopes.** They start underground from the shaft level. Engine houses on the surface pulled the cars by ropes run down boreholes. BMSA_0004's title of 1909 calls No. 2 an "underground slope". None should be pinned as a surface opening.
- Also drawn: Nos. 1, 7, 9 and 10 planes; boreholes Nos. 11-16 at the shaft pump house; slush holes Nos. 14, 16, 17, 18 and 20; power borehole No. 19, 316 ft deep, near 40.7809, -76.4456; diamond-drill holes Nos. 46, 54, 68 and 69.

**Levels (feet above sea level):** shaft level 835-860; first slope lift 695-705; second lift 590-600; No. 4 slope level 500-508; lowest sump floor I read 486.4 (?), about 630 ft below the collar, dated Feb 1922 to Apr 1923, with a 750-gallon-a-minute pump.

**Surface plant on the maps:** hoist and engine houses, boiler house, power house, compressor, slush pump house, carpenter and smith shop, locomotive house, office and lamp house, supply house, timber yard, stable, wash house, powder house, reservoir, depot, dwellings. A dirt bank is noted as removed by contractor Geo. Leiby in 1936.

### 8. The ground after closure

**State abandoned-mine inventory, "ALASKA", site PA 1596** (DATA; layers 0-2 at https://mapservices.pasda.psu.edu/server/rest/services/pasda/DEP/MapServer, October 2026 edition). Nine features, four marked reclaimed:

- **Three vertical shafts, "Reclamation Complete":**
  - 1596-06 at 40.78356, -76.43797
  - 1596-07 at 40.78329, -76.43659
  - 1596-09 at 40.77782, -76.44655
- 1596-06 is about 40 m east of the mapped main shaft and is probably it. That is my match, not the state's. I cannot name the other two.
- The table gives no reclamation dates or methods.
- Two mine-water discharge points: 1596-05 (abandoned) and 1596-08 (reclaimed, 45 gallons a minute).
- Two flooded strip pits. 1596-03 is the pond inside the loop.
- Two spoil areas, one 50 ft high and about 1 million cubic yards.
- Site PA 3612, "MT. CARMEL JUNCTION", covers the pits and spoil south and east, including an open shaft or mine entry, 3612-02, at 40.78346, -76.42265, still listed as abandoned.

**Surface-mining permits named Alaska** (DATA; https://gis.dep.pa.gov/depgisprd/rest/services/DistrictMiningOperations/DMO_MiningPermitsAnthraciteSurfaceHistoric/MapServer/0):

| Permit | Name | Holder | Issued |
|---|---|---|---|
| 666M027 | Alaska #A-62 | Reading Anthracite | May 22, 1967 |
| 667M059 | Alaska #(91-8) | Conyngham Contracting Co. | June 29, 1971 |
| 49820102 | Alaska | Great Eastern Coal Co. | Aug 16, 1982 |

So strip mining under the Alaska name was permitted into the 1980s.

**Underground after 1954** (DATA, same PASDA map service, layer names dated 202612): Al Mar Coal Co. permit 667M040, June 30, 1967. Its workings are listed under "Alaska", Nos. 9 and 10 veins, last mined 1970. Conyngham Contracting Co. permit 4969302, "Mammoth Tender Slope", February 17, 1969.

**Owners on the state parcel layer** (DATA, not deeds; https://gis.dep.pa.gov/depgisprd/rest/services/Parcels/PA_Parcels/MapServer/0):
- Shaft: Gilberton Coal Co. (8.34 acres)
- Breaker site, pond and west bank: Gilberton Coal Co. (87 acres)
- Village site: Schuylkill Carbon Fuels Inc. (184.14 acres)
- Yard and strip pits just south of the railroad: Kodiak Coal Co. (29.32 acres)
- Second air shaft and Alaska seep: Seedco Residential LLC (184.61 acres)

The layer gives no record date.

**2018-20 imagery and LiDAR** (READ; `PEMAImagery2018_2020` and `USGS_Hillshade2017_2020` at https://imagery.pasda.psu.edu/arcgis/rest/services/pasda): the railroad loop is still plain, the plant ground is wooded, a pond fills the north of the loop, and a second pond lies in the west bank. No standing colliery building is visible inside the loop. A small yard with buildings and trailers lies just south of the line.

---

## CONFLICTS WITH THE ENTRY

1. **Village.** The entry says Reliance Pit's 1958 expansion destroyed it. It still stood on June 8, 1959. "Cleared by the mid-1960s" is possible, but the photographs prove only 1959-1969.
2. **"Reading Anthracite then strip-mined the site, demolishing the colliery".** In June 1959, five years after closing, several main buildings still stood while the cleaner was gone. One or two small buildings lasted to 1971. Later stripping under the Alaska name was also done by other companies.
3. **Strip mining "1950s-1960s".** Permits named Alaska run to 1971 and 1982. A permit does not prove that coal was taken.
4. **1931 breaker.** The entry leaves it open. Maps and photographs show a cleaner at the shaft and no new breaker. The entry never mentions the cleaner.
5. **No. 3 slope "being sunk" in 1904 and the 1889 slope.** Not contradictions, but the entry does not say that these slopes were underground.
6. **Depth of the lowest workings.** Three figures: 450 ft (USGS 1985), 474 ft (USGS 2010), 486.4 ft (?) (lowest I read on the mine maps). The first two may take in places I did not see. I would quote "about 450 to 475 ft above sea level".
7. **Shaft position.** Mine map: 40.7836, -76.4384. State reclaimed-shaft point: 40.78356, -76.43797, about 40 m apart. The pit seen in LiDAR (earlier survey: 40.78376, -76.43841) favours the mine map.
8. **Photograph credit.** The overhead photograph's "Original source unknown" can be replaced; see section 2.

---

## BLOCKED

- USGS WRIR 03-4311 (Cravotta and Kirby, upper Shamokin Creek): pubs.usgs.gov returned "403 Forbidden", and the web-archive address I tried returned a web page and not the report. Not read.
- USGS water-level web service: the old address has been retired. Water levels for NU-150 after the 2010 report were not obtained.
- Bureau of Mines **Bulletin 521** (Ash and others, 1953), "Barrier pillars in western middle field": no free scan found. OneMine sells the summary for $25 (SNIPPET). The most likely source for Alaska's pumping before closure and its barrier pillars.
- PDFs of BMSA_0008 to 0011, 0012 and 0019 and of the EPCAMR sheets return "not found". The map service still serves the ones I read.

## SEARCHES THAT CAME UP EMPTY

- Web search for a state reclamation project named Alaska near Mount Carmel: only the state of Alaska. The GIS inventory above is what exists.
- Internet Archive: "barrier pillars" with "anthracite", and Ash with mine water: nothing.
- State coal-refuse reports for 2010 and 2022: no Alaska entry (text search). Reliance Bank is listed in 2022 under Gilberton Coal Co.
- State mine-entry layer: no record for the main shaft.

## NOT DONE

- Pumping volumes at Alaska before 1954, and how fast it flooded after closure.
- Position of the No. 10 plane hoist house and the No. 4 slope engine house.
- Latest dates on BMSA_0008 and 0013.
- The other 120 or so index sheets around the site, mostly neighbouring mines or regional sheets.
- 1983 colour-infrared frame HAP83 309-149.
- Deeds or tax records behind the parcel layer.
