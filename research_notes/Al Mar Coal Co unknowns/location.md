# Al-Mar Coal Co.: where Holmes Slope and No. 2 Slope ("Almar Slope") were

Scratch work (scripts, map crops, LiDAR images): `C:/Users/thoma/AppData/Local/Temp/claude/s/238868842339/scratchpad/almar_loc/`. The key images are `zoom_workings.jpg`, `zoom_title.jpg`, `zoom_slope.jpg`, `blend.png` and `blend2.png` (the sheet laid over the LiDAR hillshade), and `hs2.png`.

## Which atlas sheet shows the Almar Slope, and where is it?

### Takeaway
**Found (high confidence).** PA Mine Map Atlas sheet **BMSA_0017** (DEP Pottsville collection) is the "Almar Slope" map.

- It is a blueprint titled "WESTERN MIDDLE FLD. / ALASKA SHAFT / LEVEL 9 VN. 1"=100' / 10-VEIN / CARMEL TWP. / NORTHUMBERLAND COUNTY, PA. / ALMAR COAL CO. / SHAMOKIN. / 5-17-1969".
- The slope is drawn in yellow pencil and labelled "ALMAR SLOPE 1-10-70".
- The surveyed workings match the user's description: numbered gangways 1E–12E and 1W–8W, "10° CROP", "2ND OPENING", and spot heights +1103.8, +1104, +1087.5, +1094.3, +1103, 1093.4, +1097, +1077.3, 1065, +1058.9, +1062.3.
- On the georeferenced sheet the **slope mouth is at about 40.7840 N, 76.4507 W**, in Mount Carmel Township, Northumberland County. That is about 1 km WSW of the project's Alaska Colliery point and 0.8 km NNE of the Old Diamond Colliery point.

### Cited Findings
- Sheet index entry: Local_Shee `BMSA_0017`, Collection "DEP Pottsville". The footprint is about 0.97 km × 0.81 km, centred at 40.7844 N, -76.4517. PDF: https://www.pasda.psu.edu/minemaps/Map_Repository/DEP_Pottsville/PDF_Images/BMSA_0017.pdf — [PASDA MineMaps index layer 2](https://apps.pasda.psu.edu/arcgis/rest/services/MineMaps/MapServer/2/query?where=Local_Shee%3D%27BMSA_0017%27&outFields=*&f=json)
- Title block, read from the georeferenced image: "Western Middle Fld. Alaska Shaft Level. 9 Vn. 1"=100' / 10-Vein, Carmel Twp., Northumberland County, Pa., Almar Coal Co., Shamokin, 5-17-1969". The yellow overlay reads "ALMAR SLOPE 1-10-70". A pencil date "2/21/70" sits beside the NE workings. — [PASDA WMS geor_BMSA_0017](https://data2.pasda.psu.edu/ms3/mapserv.exe?map=C:/mapserver/mapConfig/pasda/mineMaps.map&mapid=geor_BMSA_0017&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=18N&STYLES=&SRS=EPSG:3857&BBOX=-8510576.43,4980491.95,-8510386.17,4980790.93&WIDTH=1100&HEIGHT=1728&FORMAT=image/jpeg)
- How the sheet was found: BMSA sheet numbers appear to be grouped alphabetically by colliery or company. BMSA_0001–0016 and 0020 are Alaska Colliery sheets around 40.78 N, -76.43 to -76.46. For example, BMSA_0020 is labelled "Alaska Coll'y … 4 of 4", and sheets from BMSA_0021 on jump to the Wyoming Valley. BMSA_0017 sits in the Alaska / "Al…" block. — [PASDA index query](https://apps.pasda.psu.edu/arcgis/rest/services/MineMaps/MapServer/2/query)
- Feature coordinates. I read pixel positions off the WMS render (EPSG:3857) and converted them to WGS84:
  - Slope mouth (circle at the end of the slope where the "ALMAR SLOPE" yellow leader ends): **40.78400, -76.45066**
  - "2ND OPENING" symbol: **40.78399, -76.45091**, about 20 m west of the mouth
  - Slope runs NW and down-dip to about station 6: 40.78477, -76.45165 (about 110 m ground length)
  - Farthest NW/NE gangway faces ("12E" area): about 40.7853, -76.4515
  - "CROP" (outcrop) label on the SW side: about 40.7844, -76.4518
- The same sheet shows older Alaska Colliery features NW of the Almar workings: a "No. 2 Slope Eng. House", a "Fan Shaft 18' dia. exhaust" and "Bore holes". These belong to the Alaska Colliery, not to Al-Mar. — same WMS source
- Municipality at the mouth point: Mount Carmel Township ("MT CARMEL", class 2nd-class township). — [PASDA MineMaps layer 5, Municipalities](https://apps.pasda.psu.edu/arcgis/rest/services/MineMaps/MapServer/5/query?geometry=-76.45066,40.784&geometryType=esriGeometryPoint&inSR=4326&outFields=*&f=json)

### Inferences
- The "ALMAR SLOPE 1-10-70" on this sheet is almost certainly Al-Mar's **No. 2 Slope** (worked March 1967–1970). The 1/10/1970 date falls in the slope's last, 60-day year, and No. 2 was the only Al-Mar mine working after March 1967. Confidence: high.
- How good is the georeference? The sheet's railroad and road lines lie on the matching LiDAR grades to within a few metres: the curved rail grade to the south and the road junction to the NE (see `blend.png`). The mouth position is probably good to about ±15–30 m.
- The title says "Shamokin" but the operator lists give 436 W. Third St., Mount Carmel. Shamokin is probably the surveyor's or mailing address, or the town of the engineering office.

### Gaps
- I did not download the full-resolution PDF/SID, and I did not read every small label (for example, the station-number column "R 8.0 / 8.9 / 8.8" beside gangway 8).
- The source collection's metadata gives no author or surveyor for the sheet.

## Where was Holmes Slope (1960–early 1967)?

### Takeaway
**Not located.** No atlas sheet found in this pass names Al-Mar's Holmes Slope. It was probably close to No. 2 Slope: it was in the same inspection district (23), shipped to the same D. & Z. Breaker, and in March 1967 its "men and equipment" were moved to No. 2 Slope. Its location is still an inference. Confidence that it was within about 1–2 km of the Almar Slope: low to moderate.

### Cited Findings
- 1960 report, District 23: "AI-Mar Coal Co. — Holmes Slope DM Northumberland … 6,501 a … 270 [days] 7 [employees]". Note (a): "Coal prepared at D. & Z. Breaker – District 24." — [PA Dept. of Mines annual anthracite report 1960](https://www.northernfield.info/Documents/doc01/1960.pdf) (local OCR text: `scratchpad/reports/1960.txt`, line about 4033)
- In the same 1960 District 23 list, C. & C. Coal Co. also ran a "Holmes Slope" in Northumberland County (2,505 t). So **"Holmes Slope" was not a name unique to Al-Mar**. — [1960 report](https://www.northernfield.info/Documents/doc01/1960.pdf)
- 1967 report, District 23: Al-Mar Holmes Slope DM 1,136 t, 129 days; No. 2 Slope DM 4,026 t, 187 days, 5 employees. Note (a): "Men and equipment transferred to No. 2 Slope in March 1967". Note (b): "All coal prepared at D. & Z. Breaker – District 24." — [1967 report](https://www.northernfield.info/Documents/doc01/1967.pdf) (local OCR text lines about 5126–5205)
- District 23 in 1960 and 1967 covered the Mount Carmel – Locust Gap – Kulpmont/Excelsior area. Its lists include Locust Gap Bank, Locust Summit Breaker, Mount Carmel Wharf, Reliance Pumping Station, Excelsior Bank, Skidmore Slope, Primrose S.D. Slope, and Chango Coal Co.'s "Holmes Vein S.D. Slope". — [1960](https://www.northernfield.info/Documents/doc01/1960.pdf), [1967](https://www.northernfield.info/Documents/doc01/1967.pdf)
- In 1968 the report lists Al-Mar No. 2 Slope under **District 9**, after the districts were renumbered. The same District 9 list includes Pioneer Tunnel (Ashland), B. & S. Primrose S.D. Slope and Bridy's Excelsior Bank. — [1968 report](https://www.northernfield.info/Documents/doc01/1968.pdf)

### Inferences
- **Hypothesis to test:** Holmes Slope was an earlier Al-Mar slope on the same Holmes outcrop, possibly along strike from the No. 2 workings on BMSA_0017. "No. 2" implies a "No. 1", and the Holmes Slope is the obvious candidate.
- Before naming Holmes Slope's location, check the other Alaska-block sheets: BMSA_0018 and 0019 are not in the index, and BMSA_0001–0016 are Alaska Colliery maps that may carry Al-Mar overlays. Also check the nearby DEP Wilkes-Barre (WBDO) office sheets.

### Gaps
- No sheet, DEP record or newspaper item found that gives Holmes Slope's position.
- I did not look at the 1960s annual reports' district boundary maps.

## Which vein?

### Takeaway
The sheet itself labels the Almar workings "10-VEIN", over a base map of the Alaska Shaft "Level 9 Vn." In local usage No. 9 is the Mammoth **Top Split**, which would make **No. 10 the Holmes**. That matches the company's earlier mine name, "Holmes Slope". Confidence that No. 2 Slope was in the Holmes (No. 10): moderate to high.

### Cited Findings
- Title block: "LEVEL. 9 VN. 1"=100' / 10-VEIN". "9 VN" is underlined in red and "10-VEIN" is underlined separately. — [PASDA WMS geor_BMSA_0017](https://data2.pasda.psu.edu/ms3/mapserv.exe?map=C:/mapserver/mapConfig/pasda/mineMaps.map&mapid=geor_BMSA_0017&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=18N&STYLES=&SRS=EPSG:3857&BBOX=-8510712.33,4980319.81,-8510440.53,4980464.77&WIDTH=1400&HEIGHT=746&FORMAT=image/jpeg)
- The District 23 lists pair "No. 9" with the Mammoth top split, as "No. 9 Vein T.S. Slope" (B. & B. Coal Co.; Sanders Coal Co., 1967). They also list separate "No. 10 Vein Slope" and "Holmes Vein S.D. Slope" operations. — [1967 report](https://www.northernfield.info/Documents/doc01/1967.pdf)
- USGS numbering for the neighbouring Southern field gives "Holmes (No. 10)" and "Primrose (No. 11)". A 1962 USGS bulletin on the Southern and Western Middle fields names "the Middle Split (No. 8), Holmes (No. 10), Orchard" as important beds. I saw this only in search snippets, because the PDFs returned HTTP 403. — [USGS PP 602](https://pubs.usgs.gov/pp/0602/report.pdf); [USGS Bulletin 1112-F](https://pubs.usgs.gov/bul/1112f/report.pdf)

### Inferences
- "Level 9 Vn" probably names the Alaska Colliery base sheet (the Mammoth Top Split level) that Al-Mar's surveyor drew on. "10-Vein" names the bed Al-Mar actually worked.
- The flat 10° dip and the outcrop ("10° CROP") at about 1,100 ft fit a shallow Holmes outcrop on the gentle trough near the Alaska / Mount Carmel basin.

### Gaps
- I could not open a primary USGS or PA Geological Survey table that confirms Western Middle field bed numbers (No. 9 = Mammoth Top Split, No. 10 = Holmes). The PDFs were refused (HTTP 403) and the USGS map page timed out (HTTP 504).

## What is on the ground today (LiDAR and imagery)?

### Takeaway
The site is wooded, undeveloped land. A shallow ridge sits between the abandoned curved rail grade to the south and the Alaska Colliery area to the NE. The LiDAR shows a distinct hummocky, disturbed patch about 45 × 40 m, centred at **40.7838, -76.4506**, about 25–30 m south of the mapped mouth. It is most likely the Almar mine yard or rock dump, perhaps with the backfilled slope and second-opening collapses. Ground elevation at the mapped mouth (about 1,105 ft) matches the map's spot heights.

### Cited Findings
- USGS 3DEP 1 m elevations: mapped mouth (40.78400, -76.45066) is **1,105.9 ft**; 2nd opening (40.78399, -76.45091) is **1,104.8 ft**; down-dip station 6 (40.78477, -76.45165) is **1,080.4 ft**. The map gives +1094.3 / +1104 near the mouth and +1058.9 / +1062.3 underground near station 6. — [USGS EPQS](https://epqs.nationalmap.gov/v1/json?x=-76.45066&y=40.784&units=Feet&wkid=4326)
- 3DEP hillshade: an irregular rough patch with a scarp along its south edge, plus a shallow linear trough running NNE from it, at about 40.7838, -76.4506. The rest of the slope is smooth. (Images `hs2.png` and `blend2.png`.) — [USGS 3DEP ImageServer](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer)
- USGS imagery shows continuous tree cover over the site, with no buildings. A dirt track runs N–S about 120 m to the west, and the curved rail/road grade runs about 150 m to the south. — [USGS Imagery Only basemap](https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer)

### Inferences
- The disturbed patch is probably the surface plant site: a small headframe or hoist pad, a rock dump and the sealed or collapsed slope and escape openings. The ~25–30 m offset from the mapped mouth is within the likely error of the sheet's georeference. Confidence: moderate.
- No open portal can be seen from LiDAR or imagery. Field checking would be needed.

### Gaps
- I did not check PA DEP AML inventory problem areas, eMapPA or mine-subsidence layers for this spot. The MSHA Mines.txt check (no Al-Mar entry) is from the project's earlier notes, not from this session.
- PAMAP/PEMA 2006–08 LiDAR and older aerials (for example, 1960s–70s photos showing the active mine) were not checked. Historic aerials would confirm the mouth directly.

### Sources consulted with no result
- A web search for "Al-Mar Coal" or "Almar Slope" with Mount Carmel and Holmes returned nothing relevant.
