# Al-Mar Coal Co.: historical aerials and USGS topos (No. 2 Slope, Holmes Slope, D. & Z., Swift and Bar Mac breakers)

Working files (crops, renders, scripts) are in `C:/Users/thoma/AppData/Local/Temp/claude/s/238868842339/scratchpad/aerials/` and `.../scratchpad/scripts/`. A reboot can clear that folder; the URLs below let every image be re-fetched.

**Sources used**
- PennPilot frame index: PASDA ArcGIS `PennPilot/MapServer`, layers 1 (1950s), 2 (1960s), 3 (1970s) ([service](https://apps.pasda.psu.edu/arcgis/rest/services/PennPilot/MapServer)). Near No. 2 Slope it returned only three frames from 1955–75 (see below). There is no PennPilot coverage of this spot between June 1959 and October 1969, so **Holmes Slope's working years (1960–67) are not covered by any PennPilot frame.**
  - 8 June 1959, USDA Commodity Stabilization Service, 1:20,000, Pennsylvania Aerial Surveys: [northumberland_060859_aqo_2w_100](https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_tif/northumberland_060859_aqo_2w_100.tif) (also 2w_99)
  - 18 Oct 1969, USDA ASCS, 1:40,000, Mark Hurd Aerial Surveys: [northumberland_101869_aqo_8kk_116](https://www.pasda.psu.edu/pennpilot/era1970/northumberland_1969/northumberland_1969_photos_tif/northumberland_101869_aqo_8kk_116.tif). The frame is rotated about 90° (north points to the right of the frame).
  - 12 Aug 1971, Schuylkill flight: aqs_2mm_243, frame edge only; downloaded but not analysed.
- USGS topos (TNM API, [query](https://tnmaccess.nationalmap.gov/api/v1/products?datasets=Historical%20Topographic%20Maps&bbox=-76.46,40.78,-76.44,40.79)):
  - [Mount Carmel 1955, photorevised (item 171589)](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf). Collar: "Revisions shown in purple … from aerial photographs taken 1969 and 1974. This information not field checked." Base: 1942 photos, field check 1944, culture revised 1955.
  - [Mount Carmel 1977 orthophotoquad (item 171590)](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171590_1977_24000_geo.pdf). Collar: "Orthophotograph prepared from 1:80,000-scale aerial photograph taken April 15, 1977."
  - [Shamokin 1969 (item 221811)](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Shamokin_221811_1969_24000_geo.pdf): photos 1966, field check 1969. [Shamokin 1969 photorevised (item 221812)](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Shamokin_221812_1969_24000_geo.pdf): "Revisions shown in purple … aerial photographs taken 1975."
- Georeferencing method: topo crops were placed by interpolating between the neatline corners in each GeoPDF's LGIDict, which are on the NAD27 graticule. Checked against modern Esri imagery at the Route 61–railroad crossing ("BM 1101"), the NAD27 positions sit about 23 m west and 13 m south of their WGS84 positions, so about +0.00027° longitude and +0.00012° latitude were added. Residual error is about ±20–30 m. PennPilot frames are not orthorectified; they were positioned by eye against the topo and modern imagery, so their positions are good only to about ±50 m.
- Rights:
  - PennPilot frames are USDA (CSS/ASCS) photography distributed free by PA DCNR and PASDA. They are generally treated as public domain (U.S. government work). Credit "USDA / PennPilot, PA DCNR–PASDA" and give the frame ID. This status was not confirmed on a PASDA rights page.
  - USGS topos and orthophotoquads are U.S. government works in the public domain; credit "USGS".
  - The Esri World Imagery used only for alignment is copyrighted and **must not be reused**.

## 1. Al-Mar No. 2 Slope (1967–70)

### Takeaway
The 1955 Mount Carmel topo, photorevised from 1969 and 1974 photography, shows a **new (purple) small building on a knoll, with an unimproved truck road** running about 70 m north and then about 270 m east to Route 61. The building is at about **40.7840, -76.4508 (WGS84)**, within about 10–20 m of the slope mouth mapped on BMSA_0017. On 8 June 1959 the same spot is unbroken forest. This is the best available image evidence for the No. 2 Slope yard and hoist house. Confidence is **moderate–high** for the location and **moderate** that the building is Al-Mar's hoist house.

### Cited Findings
- On the photorevised Mount Carmel sheet, a single small purple (1969/74-revision) building stands inside a small closed contour (a knoll or mound). A purple double-line unimproved road leaves it northward and turns east to meet Route 61 just north of the Conrail crossing (BM 1101). Raw NAD27-graticule position is 40.78385, -76.45104; datum-corrected it is about **40.78397, -76.45077**. That is about 10 m from the mapped mouth (40.78400, -76.45066) and about 15 m from the second opening (40.78399, -76.45091). Rendered as `pr_no2_zoom.png` — [USGS Mount Carmel 1955 photorevised](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)
- The revisions come from 1969 and 1974 photographs, so the building existed in 1969 and/or 1974, the right window for a slope working 1967–70 — [same map, collar](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)
- 8 June 1959 (frame aqo_2w_100): the slope site is closed forest between the north–south power-line clearing (about 120 m west) and the railroad curve (about 50 m south). It shows no yard, dump or building. A dirt road already ran east from the power line about 100 m north of the site toward the later Route 61 junction. That road is probably the one the topo later shows as the mine's truck road. Rendered as `crop59_no2_zoom.jpg` — [PennPilot 1959 frame](https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_jpg_400/northumberland_060859_aqo_2w_100.jpg)
- 18 Oct 1969 (frame aqo_8kk_116), while No. 2 was working (it worked 312 days in 1969): at 1:40,000 and about 2.5 m per pixel, the only features are the same dirt road running east from the power line and a small light spot about 20 m across, roughly 40 m north of the estimated mouth. Neither a hoist house nor a rock dump can be resolved. Rendered as `crop69_no2_zoom.jpg` — [PennPilot 1969 frame](https://www.pasda.psu.edu/pennpilot/era1970/northumberland_1969/northumberland_1969_photos_jpg_400/northumberland_101869_aqo_8kk_116.jpg)
- 15 Apr 1977 orthophoto: the knoll and building site look dark (wooded or regrown); no building is visible at this resolution. A bright disturbed patch about 70 × 50 m lies about 80 m east and 150 m north of the building. The same patch is already visible in 1959 near the road junction, so it **pre-dates Al-Mar** and is not No. 2's dump. Rendered as `ortho77_no2_zoom.png` — [USGS Mount Carmel 1977 orthophotoquad](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171590_1977_24000_geo.pdf)

### Inferences
- The purple building is very probably No. 2 Slope's hoist or engine house. It is new between the 1955 base and the 1969/74 photography, isolated in woods, served by a truck road, and sits on the mapped mouth.
- The closed contour (knoll) at the building is part of the 1955 base, which was mapped from 1942 photography. A mound there before Al-Mar suggests an **older dump or earlier working at the same outcrop**, which Al-Mar may have reopened. The LiDAR-disturbed patch at 40.7838, -76.4506 is about 20 m south of the mouth and fits a small rock dump on or beside that knoll. This is unconfirmed.
- The truck road on the topo is roughly the 1959 dirt road, so Al-Mar probably reused an existing woods road to reach Route 61.

### Gaps
- No 1967–70 photo at better than 2.5 m per pixel was found. USGS EarthExplorer single frames (for example the 1970s NHAP/USGS photography) were not searched and might resolve the hoist house and dump.
- The 1974 source photos for the topo revision were not obtained, so whether the building was still standing in 1974 or was drawn from the 1969 photos is unknown.

## 2. Al-Mar Holmes Slope (1960 to March 1967)

### Takeaway
**Not located.** PennPilot has no frame of this area between 8 June 1959 and 18 October 1969, so no aerial shows Holmes Slope working. The 1969/74 photorevision shows no other new purple mine feature within about 2 km of No. 2 along the Holmes outcrop belt. One weak candidate was found and is probably not a mine.

### Cited Findings
- PennPilot index queries for the bbox -76.475 to -76.43, 40.77 to 40.80 returned only 1950 (14 Aug 1950), 1959 (8 June), 1969 (18 Oct) and 1971 frames — [PennPilot MapServer](https://apps.pasda.psu.edu/arcgis/rest/services/PennPilot/MapServer)
- The photorevised Mount Carmel sheet was scanned over about 3 × 3 km centred on No. 2 (`pr_wide.png`). The No. 2 building is the only purple isolated building in the wooded belt between Kulpmont, Strong and Locust Gap. The other purple features are industrial buildings along Route 54/61 and strip-mine patterns — [USGS Mount Carmel 1955 photorevised](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)
- **Weak candidate:** a black (pre-1955 base) small building at the end of a double-dashed woods road, at about **40.7830, -76.4610** (datum-corrected, ±30 m). It is about 790 m west and 120 m south of No. 2, roughly along the ENE strike. In the 8 June 1959 frame this spot is a small clearing where two woods roads meet, holding a **round bright object about 15 m across**. No rock dump is visible. Rendered as `cand_w_59_69.jpg` — [1959 frame](https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_jpg_400/northumberland_060859_aqo_2w_100.jpg); [topo](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)

### Inferences
- The round object with no dump looks more like a water tank or reservoir than a slope yard. Confidence that this is Holmes Slope is **low**, and it should not be plotted.
- Holmes Slope closed in March 1967 and its men and equipment moved to No. 2. Its small dump may therefore have been too faint or overgrown by October 1969 to show at 1:40,000. That would also explain why the 1969/74 photorevision did not pick it up.

### Gaps
- No 1960–67 aerial was found. The best remaining lead is USGS EarthExplorer "Aerial Photo Single Frames" (for example a 1962–65 USGS or ASCS mission over Northumberland County), which was not searched in this pass.
- The 1:20,000 June 1959 frames (2w_99, 2w_100) predate the mine but could serve as a "before" baseline once a candidate is found.

## 3. D. & Z. Breaker (D. & Z. Coal Co., Weigh Scales)

### Takeaway
Weigh Scales is a hamlet on Route 61 in the Shamokin Creek valley north of Shamokin, at about **40.8112, -76.5826**. OpenStreetMap places it in Ralpho Township; the earlier project note says Coal Township, and this was not resolved. The 1969 Shamokin topo shows a row of long industrial buildings along a rail spur on the east side of Route 61 at about **40.8125–40.8153, -76.582**. These are almost certainly the "Weigh Scales" breakers. However, "Weigh Scales" was the mailing location of several plants (Split Vein, Stanley, Pursel, Slo-Burn washery, Bar-Mac, G.M.P./Hoover, K. & D.), and the topo has no labels, so **which building was D. & Z. is not determined**. Confidence is high for the cluster and low for any one building.

### Cited Findings
- Annual reports list D. & Z. Coal Co. and its D. & Z. Breaker at "Weigh Scale(s)": 1957, 1958, 1961, 1962, 1963, 1965, 1966 ("Weigh Scale"), 1968 and 1969 ("Weigh Scales 17872"). The official was Stanley Diminick, Shamokin (1962, 1964, 1966: P.O. Box 351; 1967; 1968: P.O. Box 307). Diminick also ran a separate **Diminick Coal Sales / Diminick Breaker at Paxinos** (1964–69; 1966 address "Ralpho Township") — PA Dept. of Mines annual reports, [1966](https://www.northernfield.info/Documents/doc01/1966.pdf), [1968](https://www.northernfield.info/Documents/doc01/1968.pdf), [1969](https://www.northernfield.info/Documents/doc01/1969.pdf) (local OCR text)
- The same directories place many other plants at Weigh Scales: Split Vein, Stanley, Pursel, Slo-Burn washery, Glosek Bros., Ace Coal Sales, Bar-Mac, and G.M.P. (Hoover Breaker, 1970) — [1957](https://www.northernfield.info/Documents/doc01/1957.pdf), [1960](https://www.northernfield.info/Documents/doc01/1960.pdf), [1969](https://www.northernfield.info/Documents/doc01/1969.pdf), [1970](https://www.northernfield.info/Documents/doc01/1970.pdf)
- The Weigh Scales hamlet point is at 40.8112212, -76.5826425 (Ralpho Township, Northumberland County, ZIP 17872) — [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/search?q=Weigh%20Scales%2C%20Pennsylvania&format=json)
- On the Shamokin topo (1966 photos, field check 1969, purple revisions from 1975), a line of four or five long rectangular buildings stands on the east side of Route 61 beside a rail siding, from about 40.8125 to 40.8153 at -76.582 (datum-corrected). One or two small purple 1975 additions sit nearby. Rendered as `ws_811.png` and `pax_ws_812.png` — [Shamokin 1969](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Shamokin_221811_1969_24000_geo.pdf); [Shamokin 1969 photorevised 1975](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Shamokin_221812_1969_24000_geo.pdf)
- Web searches for "D. & Z." or Diminick with "Weigh Scales" returned nothing relevant — [web search, no relevant hits; example result](https://Www.Wikipedia.org/wiki/Coal_breaker)

### Inferences
- D. & Z. Breaker was probably one of the long buildings in the Weigh Scales row at about 40.813–40.815, -76.582. Without a labelled source it should be plotted, if at all, only as "Weigh Scales (approx.)".

### Gaps
- No source assigns names to the individual Weigh Scales buildings. The fixes would be a Sanborn or insurance map, a DEP mine-map atlas sheet, or a local newspaper. The 1959 and 1969 PennPilot frames for Weigh Scales were not pulled and could show which plants were active.

## 4. Swift Breaker (Swift Coal Sales, Paxinos)

### Takeaway
Paxinos (Ralpho Township) is at about **40.8506, -76.5805**. On the 1969 Shamokin topo, the only large industrial building there is a long black building beside a rail spur about 450 m south-southwest of the village, at about **40.8466, -76.5823**. Coal or refuse storage areas (crosshatched) lie between it and the village. Paxinos had two breakers in the 1960s, **Swift** and **Diminick**, so the building is a candidate for Swift Breaker. Confidence is moderate for "a breaker" and low for "Swift".

### Cited Findings
- Swift Breaker belonged to Swift Coal Sales, Paxinos, in 1957, 1958, 1960, 1964, 1968, 1969 and 1970; it became Swift Coal Sales, Inc. by 1970. The official was Adam Swift, 1100 Center Street, Shamokin (1965–70) — [1965](https://www.northernfield.info/Documents/doc01/1965.pdf), [1968](https://www.northernfield.info/Documents/doc01/1968.pdf), [1970](https://www.northernfield.info/Documents/doc01/1970.pdf)
- Diminick Breaker (Diminick Coal Sales) was also at Paxinos (1964–69; 1966 location "Ralpho Township") — [1966](https://www.northernfield.info/Documents/doc01/1966.pdf), [1968](https://www.northernfield.info/Documents/doc01/1968.pdf)
- The Paxinos hamlet point is at 40.8506416, -76.5805127 — [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/search?q=Paxinos%2C%20Pennsylvania&format=json)
- On the Shamokin topo, a long black building stands at about 40.8466, -76.5823 (datum-corrected, ±30 m) beside a spur off the line along Shamokin Creek. Two black crosshatched storage areas lie to its northeast, and another crosshatched area is about 0.6 km east. The 1975 revision adds small purple buildings near the crosshatched areas. Rendered as `pax_811.png` and `pax_ws_812.png` — [Shamokin 1969](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Shamokin_221811_1969_24000_geo.pdf); [photorevised](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Shamokin_221812_1969_24000_geo.pdf)
- A web search for "Swift Coal" Paxinos returned nothing relevant.

### Inferences
- One Paxinos breaker was probably the long building at 40.8466, -76.5823, and the other probably used the crosshatched yard to the east. Which was Swift is unknown.

### Gaps
- No labelled source or photo distinguishes Swift from Diminick at Paxinos. PennPilot 1959 and 1969 frames of Paxinos were not pulled.

## 5. Bar Mac Breaker (Bar-Mac Coal Co., Inc.)

### Takeaway
The **Bar-Mac Coal Co., Inc.** breaker was a "BP" (preparation-only) plant at **Weigh Scales**, District 24, operating from at least 1955 to about 1968. By 1969 it had been renamed the **G.M.P. Breaker** (G.M.P. Coal Co., Inc.). Its named officials were **Gene (Eugene) Bartoli** (1962 directory), and **Charles Greco, P.O. Box 412, Mount Carmel** in 1965–67. That suggests "Bar-Mac" may combine Bartoli and another partner. That is an inference. The site lies within the Weigh Scales breaker row (about 40.813–40.815, -76.582), but no individual building could be tied to it.

### Cited Findings
- Directory entries for "Bar-Mac Coal Co." with "Weigh Scale(s)": 1957 ("Bar-Mac Coal Co. … Weigh Scale"), 1958 ("Weigh Scales"), 1960, 1962 ("Bar Mac Coal Co., Inc. Weigh Scale"), 1963, 1965 ("Weigh Scales"), 1967 and 1968 ("Bar-Mac Breaker – Bar-Mac Coal Co., Inc. – Weigh Scales – 17872") — [1957](https://www.northernfield.info/Documents/doc01/1957.pdf), [1958](https://www.northernfield.info/Documents/doc01/1958.pdf), [1962](https://www.northernfield.info/Documents/doc01/1962.pdf), [1965](https://www.northernfield.info/Documents/doc01/1965.pdf), [1968](https://www.northernfield.info/Documents/doc01/1968.pdf)
- The 1962 operator list reads "Bar Mac Coal Co., Inc. BP – Gene Bartoli – Shamokin". The 1965 list reads "Bar Mac Coal Co., Inc. BP – C. Greco – P.O. Box 412 – Mount Carmel", with "Blended Coal Co." under the same C. Greco, P.O. Box 412. The 1967 list reads "Bar-Mac Coal Co., Inc. BP – Charles Greco – Box 412 – Mt. Carmel". These come from OCR of two-column lists, which elsewhere slip by one row. The Greco entries agree across three years, but the Bartoli 1962 line is unverified. Eugene Bartoli also ran Bartoli Construction Co. and C.B.M. Coal Co. (Wilkes-Barre) — [1962](https://www.northernfield.info/Documents/doc01/1962.pdf), [1965](https://www.northernfield.info/Documents/doc01/1965.pdf), [1967](https://www.northernfield.info/Documents/doc01/1967.pdf)
- The 1969 preparation-plant list marks "G. M. P. Breaker *" with the footnote "* Formerly the Bar-Mac Breaker". In 1970 G.M.P. Coal Co., Inc. (530 E. Seventh St., Mt. Carmel) operated it, and the 1970 plant list includes "Hoover Breaker – G. M. P. Coal Co., Inc. – Weigh Scales" (OCR column alignment uncertain) — [1969](https://www.northernfield.info/Documents/doc01/1969.pdf), [1970](https://www.northernfield.info/Documents/doc01/1970.pdf)
- Bar-Mac produced coal itself in 1967 (a Northumberland deep mine plus breaker; 601 t) and prepared coal for many small District 23/24 mines in 1956–68. A 1958 line, "Bar-Mac Coal Co. BP – Walter Bartol – Llewellyn", is probably a slipped OCR row — [1958](https://www.northernfield.info/Documents/doc01/1958.pdf), [1967](https://www.northernfield.info/Documents/doc01/1967.pdf)
- A web search for "Bar-Mac" coal at Weigh Scales or Shamokin returned nothing relevant.

### Inferences
- Bar-Mac took half of Al-Mar's coal in 1962–64, and D. & Z. took the other half. Both were at Weigh Scales, so Al-Mar's trucks probably ran to the same row of plants on Route 61 north of Shamokin.
- The officers' names hint that "Bar-Mac" may derive from Bartoli; the "Mac" part is unexplained. This is speculation.

### Gaps
- No building-level location for Bar-Mac (later G.M.P.) has been found. The page images of the 1962 and 1965–69 directories should be read to confirm the officer rows, because the OCR column order is unreliable. A Mount Carmel Item or Shamokin News-Item search on "Bar-Mac" or "G.M.P. Coal" would be the next step.
