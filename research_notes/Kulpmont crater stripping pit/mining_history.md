# Mining history of "the Crater" stripping pit (40.79082, -76.44777), Mount Carmel Township, between Kulpmont and Strong

Working files are in the scratchpad `C:/Users/thoma/AppData/Local/Temp/claude/s/021894883848/scratchpad/`: `topo/pr_crater.png`, `topo/pr_wide.png` and `topo/oq_crater.png` (topo and orthophoto crops), `pp/f59_pit.jpg` (1959 aerial crop), `pp/f69_s.jpg`, `pp/f50_s.jpg` and `pp/f39_s.jpg` (whole-frame thumbnails), `usgs.txt` (text of USGS WRI 03-4311) and `pa1591poly.json` (AML polygons). A reboot can clear this folder. Every source URL is given below so the files can be fetched again.

## 1. What is the Crater officially, and which tract or colliery is it on?

### Takeaway
The point falls inside PA DEP / OSMRE AML problem area **PA 1591 "STRONG"**, on feature **1591-02, "21 Flooded Strip Mine"**. That feature is rated Priority 1 ("Extreme Health or Safety Impact"), is unreclaimed, and carries an estimated volume of 5,600,000 cubic yards. The USGS topo labels the pit's ground **"GREEN RIDGE"**, with the village of **Strong** just to the northeast. Bell's 1891 county history places the Susquehanna Coal Company's **Pennsylvania Colliery** on the "Green Ridge tract", so the pit is very probably on that colliery's ground. No historic pit name such as "Pennsylvania Strip" or "Green Ridge Strip" was confirmed. No source was found that uses the name "the Crater"; it appears to be a local nickname only.

### Cited Findings
- A point query at 40.79082, -76.44777 returns AML Inventory Site **PA 1591, Name "STRONG"**. The site has 19 features, 4 of them reclaimed, and its status is "AML Inventory List" — [PA DEP eMapPA External Extraction, layer 50 "AML Inventory Site"](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/50)
- The same point falls inside AML polygon feature **1591-02**: SF_TYPE "Coal Surface Mine", status "Abandoned", priority 1 "Extreme Health or Safety Impact", problem code "21 Flooded Strip Mine", VOLUME_CY 5,600,000, keywords "HWB,DI" (hazardous water body; dangerous impoundment), status "UNREC,UNREC" (both unreclaimed) — [eMapPA layer 51 "AML Polygon Feature"](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/51)
- The other mapped features of PA 1591 around the pit:
  - 1591-01 is a spoil pile, 60 ft high and 1,700,000 cubic yards, just west and southwest of the pit (40.7879-40.7925, -76.4557 to -76.4449).
  - 1591-08 is a large spoil area of about 81 ha, north of the pit along Green Ridge.
  - 1591-07 is a small spoil pile.
  - 1591-14 is a refuse pile east of the pit.
  - All four are unreclaimed.
  - Source: [eMapPA layer 51](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/51)
- The 1955 USGS Mount Carmel 7.5' topo, photorevised from 1969 and 1974 photographs, prints "GREEN RIDGE" across the pit area and labels the village "Strong" about 1 km to the northeast — [USGS Mount Carmel 1955, photorevised (TNM item 171589)](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)
- Bell's 1891 county history says that in 1879 the Mineral Railroad and Mining Company "opened up a large colliery on the Green Ridge tract near Mt. Carmel and called it the Pennsylvania colliery." The state inspector's 1878-79 reports first list it as "Green Ridge", with a slope down the north dip of the No. 9 (Twin) vein. It was later run by the Susquehanna Coal Co. and the Susquehanna Collieries Co. This is the repository's existing Pennsylvania Colliery entry, with Bell and the inspector reports as its sources — local file `data/collieries.geojson`, id `pennsylvania-colliery`; [Bell 1891 transcription (USGenWeb)](http://files.usgwarchives.net/pa/northumberland/areahistory/bell0013.txt)
- The repository's Pennsylvania Colliery point (40.79728, -76.44597) is about 0.73 km north-northeast of the Crater. No other colliery in the dataset is closer. — local `data/collieries.geojson`
- In eMapPA, the AML-related complaints nearest the pit name "SUSQUEHANNA COAL COMPANY" as the related company and give the AML problem area as REF_PA_PRIM_FAC 1591 (or 3661 to the west). They are subsidence complaints, for example at 40.79095, -76.45525 (2012) and 40.79556, -76.44389 (2003) — [eMapPA layer 2 "AML Inquiry"](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/2)

### Inferences
- The AML site name "STRONG" comes from the village of Strong just to the northeast, not from a colliery.
- The pit lies on Green Ridge, on what Bell calls the Green Ridge tract, and the complaints in problem area 1591 point to Susquehanna Coal Company. So the most likely tract and owner is the **Pennsylvania Colliery / Green Ridge tract of the Susquehanna Coal Co. (later Susquehanna Collieries Co.)**. This is an inference (medium confidence); no lease or stripping map has been seen.
- **Do not confuse it with** the "Excelsior Mine pit overflow" (SR12, 2.9-acre pond at 40.7737, -76.4934) in USGS WRI 03-4311, which is a different flooded strip pit about 4 km to the southwest. The Al-Mar slopes (about 0.8 km south) and the Old Diamond / Locust Gap strip pits (about 1.5-2 km south, across the gap) are also separate sites.

### Gaps
- The name "the Crater" was not found in any newspaper, government or web source. It is "Original source unknown." (presumably oral or local usage).
- No PA Mine Map Atlas sheet (BMSA) covering the pit was checked. A Susquehanna "Pennsylvania Colliery" surface or stripping map, if one survives, would settle the tract and operator.

## 2. Who stripped it, and when?

### Takeaway
The aerial photos date the pit's excavation to **between about 1942 and June 1959**. By 8 June 1959 it was already a sharp-walled, rectangular, **water-filled** pit with fresh light-coloured highwalls and spoil. It was still flooded in October 1969 and April 1977. **The operator is not documented.** The best inference is Susquehanna Collieries Co. or a contractor on its Pennsylvania Colliery land (low-medium confidence). No source ties the pit to Reading Anthracite, Blaschak, Mid-Valley or a named independent.

### Cited Findings
- **8 June 1959**, USDA frame AQO-2W-100 (1:20,000): a large, dark, flat-bottomed rectangular water body with straight north and west walls, fresh pale spoil and highwalls on all sides. A railroad runs along its southeast side, and smaller water-filled cuts lie in line to the east (crop `pp/f59_pit.jpg`) — [PennPilot frame northumberland_060859_aqo_2w_100](https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_jpg_400/northumberland_060859_aqo_2w_100.jpg)
- **18 October 1969**, USDA frame AQO-8KK-116 (1:40,000; north is to the right of the frame): an elongated dark water-filled pit between Kulpmont and Mount Carmel in the same position — [PennPilot frame northumberland_101869_aqo_8kk_116](https://www.pasda.psu.edu/pennpilot/era1970/northumberland_1969/northumberland_1969_photos_jpg_400/northumberland_101869_aqo_8kk_116.jpg)
- **15 April 1977** USGS orthophotoquad: a dark, rectangular, steep-sided water body centred on the coordinates, with a railroad along its southeast corner (crop `topo/oq_crater.png`). The collar reads "prepared from 1:80,000-scale aerial photograph taken April 15, 1977." — [USGS Mount Carmel 1977 orthophotoquad (item 171590)](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171590_1977_24000_geo.pdf)
- On the 1955 Mount Carmel topo (base from 1942 photos, field check 1944, culture revised 1955), the pit appears only as a **purple** stippled rectangle, meaning it was added "from aerial photographs taken 1969 and 1974." The brown base contours run continuously under it, showing a knoll and slope rather than a pit (crop `topo/pr_crater.png`) — [USGS Mount Carmel 1955 photorevised](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)
- PennPilot holds earlier frames for this spot: 7 January 1939 (northumberland_010739_aqo_93_35 / _36) and 14 August 1950 (northumberland_081450_aqo_3f_128 / _129). At the 667-687 px preview resolution the pit could not be identified with confidence in either frame — [PennPilot MapServer index](https://apps.pasda.psu.edu/arcgis/rest/services/PennPilot/MapServer); [1950 preview](https://www.pasda.psu.edu/pennpilot/px/era1950/northumberland_081450_aqo_3f_128.jpg); [1939 preview](https://www.pasda.psu.edu/pennpilot/px/era1940/northumberland_010739_aqo_93_35.jpg)
- Regional context: the state tables credit the Pennsylvania Colliery with 818,065 tons in 1935, 578,090 in 1938 and 48,532 in 1941. By 1955 only a "Pennsylvania Ramp" with no output is listed — local `data/collieries.geojson` (`pennsylvania-colliery`, from the state annual reports)

### Inferences
- The 1942-based topo contours show unbroken ground, and the pit was mature and flooded by June 1959. So the main stripping most likely happened **in the 1940s-1950s**. That is the period when Susquehanna Collieries' deep output at Pennsylvania Colliery collapsed (1938 to 1941) and the companies turned to stripping. This is an inference; the start and end years are not documented.
- The fresh, unvegetated spoil in 1959 points to work in the few years before 1959, perhaps the mid-1950s (low confidence).

### Gaps
- No stripping contractor or operator is named in any source found. Four web searches ("the crater" Kulpmont; Kulpmont stripping pit; Pennsylvania strip/pit with Susquehanna; Green Ridge stripping) returned nothing about this pit. Next steps:
  - The PA Dept. of Mines annual reports (1945-1960) list strip pits by company and colliery. Look for a "Pennsylvania Strip" or "Green Ridge Strip" under Susquehanna Collieries Co.
  - Check the Mount Carmel Item and Shamokin News-Dispatch for "Green Ridge" or "Strong" stripping.
  - Look for a Susquehanna stripping map in the PA Mine Map Atlas.
- The 1950 frame should be checked at full TIFF resolution (northumberland_081450_aqo_3f_128.tif) to narrow the date to before or after 1950.

## 3. Coal veins, structure, dimensions and depth

### Takeaway
**Size:** the AML polygon covers about **9.5 ha (about 23-24 acres)**. Its extent is about 0.84 km east-west by 0.28 km north-south, and the open water in 1977 was about 535 m x 205 m. The AML estimated volume is 5.6 million cubic yards. **Depth** is not recorded. **Veins exposed:** not documented. The east-west elongation along Green Ridge fits a pit dug along the outcrop of the steeply dipping veins on a fold limb. The repository's Pennsylvania Colliery entry records a slope down the "north dip of the No. 9 (Twin) vein" here, so the No. 9 / Mammoth-group veins are the likeliest target (unconfirmed).

### Cited Findings
- AML polygon 1591-02 bounding box: 40.78986-40.79234 N, -76.45112 to -76.44111 W. Planar area computed from the WGS84 polygon is about 95,300 m² (the layer's SHAPE.AREA of 167,431 is in Web-Mercator units and inflated by about 1.75x at this latitude). VOLUME_CY is 5,600,000 and HEIGHT_FT is 0 — [eMapPA layer 51](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/51)
- 1977 orthophoto: the open water measures about 440 x 170 px at about 1.22 m/px in a 762 m crop, so roughly 535 m x 205 m. This is my measurement, about ±10% — [USGS Mount Carmel 1977 orthophotoquad](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171590_1977_24000_geo.pdf)
- The Pennsylvania Colliery's first slope (1878-79) went "300 yards down the north dip of the No. 9 (Twin) vein" — local `data/collieries.geojson` (`pennsylvania-colliery`, from the state inspector's report)
- The pit lies beside long east-west belts of spoil and strip cuts on Green Ridge, shown as purple mine-dump and strip patterns on the photorevised topo — [USGS Mount Carmel 1955 photorevised](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/PA/24000/PA_Mount%20Carmel_171589_1955_24000_geo.pdf)

### Inferences
- The AML volume of 5.6 million cubic yards spread over about 9.5 ha would mean an average void depth of roughly 45 m (about 150 ft). This is a rough consistency check only and should not be cited as a measured depth.

### Gaps
- No vein identification, highwall height or water depth was found. Sources to check:
  - The USGS geologic map of the Mount Carmel quadrangle (Wood and others' Western Middle Field series, 1960s-70s) would show the outcrops and the fold axis through the pit.
  - PA DEP BAMR project files for PA 1591.

## 4. DEP permits, AMLIS, reclamation, subsidence and relation to nearby mines

### Takeaway
The pit is **listed in the AML inventory (PA 1591-02) as an unreclaimed Priority 1 flooded strip mine**. No active surface-mining permit, digitized mined area or underground permit boundary covers the point in eMapPA. It drains toward large AMD outflows at its east end (1591-03, about 3,000 gpm, and 1591-04, about 70 gpm, both marked "Reclamation Complete" / "UTL"). Several subsidence complaints and mine openings in the surrounding Susquehanna Coal ground are on file. The nearest permit is a Susquehanna Coal "PA Colliery" refuse-reprocessing permit (49870201, approved cessation) about 0.9 km to the west.

### Cited Findings
- Point queries of eMapPA layers 47 (Digitized Mined Area) and 48 (Underground Mining Permit Boundaries) returned **no features** at the coordinates. Buffer queries of 1.2 km on layers 37 (Surface Mine - CMO) and 45 (Surface Mine - IMMO) also returned none — [eMapPA External Extraction MapServer](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer)
- **1591-03**, Impacted Water Source, "14 AMD Discharge Area", FLOW_GPM 3000, at 40.79072, -76.44453 (east end of the pit, about 270 m east of the target point). Status "Reclamation Complete" / "UTL"; quantity 1,500 gal/min — [eMapPA layer 23 "AML Point Feature"](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/23)
- **1591-04**, AMD discharge area, 70 gpm, at 40.78858, -76.44797 (just south of the pit), "Reclamation Complete" — [eMapPA layer 23](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/23)
- Other PA 1591 points nearby:
  - 1591-05 is an open shaft/mine entry at 40.79059, -76.44249 ("Reclamation Complete").
  - 1591-15 to -19 are "Crop Fall or Subsidence Opening" features (unreclaimed) between -76.4357 and -76.4553 at about 40.793-40.794.
  - 1591-13 is a reclaimed crop fall at 40.79884, -76.44066.
  - 2053-12 is a reclaimed 60 ft vertical shaft at 40.80126, -76.44491.
  - Source: [eMapPA layer 23](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/23)
- **Refuse reprocessing:** Susquehanna Coal Co., "SUSQUEHANNA COAL PA COLLIERY MINE", permit 49870201, at 40.79306, -76.45778, status "APPROVED CESSATION" — [eMapPA layer 36 "Refuse Reprocessing - CMO"](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/36)
- **BAMR project nearby:** "MINE RECLAMATION PROJ OSM 49 3661 101.1", St Mary's Cemetery East (wetland, abandoned surface mine reclamation, active), at 40.78917, -76.45944. That is about 1 km west, in a different AML problem area (3661), not the Crater — [eMapPA layer 25 "Surface Mine Reclamation"](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/25)
- **Neighbouring AML problem areas** within 1.5 km: PA 1596 "ALASKA" (9 features, 4 reclaimed), PA 3612 "MT. CARMEL JUNCTION" (8 features), PA 3661 (to the west/southwest), and PA 1593 "DOOLEYVILLE" (reclamation complete) — [eMapPA layer 50](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External_Extraction/MapServer/50)
- **USGS AMD survey of 1999-2001 (WRI 03-4311):** none of its sites (SR1-SR36A) lies at the Crater. The nearest sampled discharges are the Scott Ridge Mine Tunnel at Kulpmont (SR19, 40°47'31.5", 76°29'20.8"), the Colbert Mine Breach (SR20), and the Greenough discharge near Marion Heights (SR31-32). Its only flooded strip pit is the Excelsior pit (SR12) — [Cravotta and Kirby, USGS WRI 03-4311 (NRC mirror)](https://www.nrc.gov/docs/ML1428/ML14282A751.pdf)
- **Nearby deep mines** and their distance from the Crater: Pennsylvania Colliery 0.73 km NNE; Al-Mar No. 2 Slope 0.79 km S; Al-Mar Holmes Slope 1.08 km SW; Alaska 1.29 km SE; Old Diamond 1.49 km S; Sioux 1.56 km NE; Greenough 1.89 km NW; Locust Gap 2.14 km S; Scott 2.24 km W; Reliance 2.45 km E — local `data/collieries.geojson` (distances computed)

### Inferences
- Within the AML database, the Crater's water is linked to large AMD discharges at its east end (1591-03 at about 3,000 gpm). The pit probably intercepts the Pennsylvania Colliery mine pool. This is unconfirmed; it is not stated in any source read.
- The "Reclamation Complete / UTL" flags on 1591-03 and -04 may record a water-supply use or treatment, not a removed discharge. The meaning of "UTL" was not confirmed.
- No reclamation or remining permit covers the pit itself, which fits the "UNREC" status on 1591-02.

### Gaps
- The OSMRE e-AMLIS record for PA 1591 (cost estimates, date the problem area was entered) was not retrieved.
- No BAMR project record for backfilling the Crater was found.
- Mine-subsidence-insurance data were not checked.
- The exact meaning of the AMLIS keywords "HWB, DI" and status "UTL" was not verified from a code list.
