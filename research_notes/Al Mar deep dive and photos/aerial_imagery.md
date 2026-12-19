# Al-Mar Coal Co. mine sites: aerial and ground imagery, 1955 to today

The two sites are Holmes Slope (1960 to March 1967; mouth 40.78353, -76.45630; air shaft about 40.7837, -76.4562) and No. 2 Slope (1967-1970; mouth 40.78400, -76.45066; second opening 40.78399, -76.45091). They lie about 480 m apart, in woods west of PA Route 61, between Kulpmont and Mount Carmel, Northumberland County.

Images are in `images/` (all JPG, north up, at most 1500 px wide). Each image has a marked copy, with small labelled circles, a 100 m scale bar and a north arrow, plus an `-unmarked` copy with the same scale bar and north arrow but no site markers. Every image has a caption strip below it. The working scripts and raw downloads are in the scratchpad folder `C:/Users/thoma/AppData/Local/Temp/claude/s/238868842339/scratchpad/photos_deep/`: `make.py` and the `dl/` full-resolution TIFFs.

## Image inventory (source, ID/date, URL, rights, suggested credit)

| File stem (each also has an `-unmarked` copy) | Date | Source / ID | Rights | Suggested credit |
|---|---|---|---|---|
| `al-mar-both-sites-1959-pennpilot`, `holmes-slope-1959-pennpilot`, `no2-slope-1959-pennpilot` | 8 Jun 1959 | USDA ASCS frame AQO-2W-99, `northumberland_060859_aqo_2w_99`, 1:20,000. Full TIFF: [PASDA](https://www.pasda.psu.edu/pennpilot/era1960/northumberland_1959/northumberland_1959_photos_tif/northumberland_060859_aqo_2w_99.tif) | US federal (USDA) work, public domain; distributed free by PASDA | "USDA aerial photo via PennPilot (PA DCNR / PASDA)" |
| `...-1969-pennpilot` (3 views) | 18 Oct 1969 | USDA ASCS frame AQO-8KK-116, `northumberland_101869_aqo_8kk_116`, 1:40,000. Full TIFF (11116 x 11092 px): [PASDA](https://www.pasda.psu.edu/pennpilot/era1970/northumberland_1969/northumberland_1969_photos_tif/northumberland_101869_aqo_8kk_116.tif). Rotated 90 degrees counter-clockwise to put north up | Public domain (USDA) | "USDA aerial photo via PennPilot (PA DCNR / PASDA)" |
| `...-1971-pennpilot` (3 views) | 12 Aug 1971 | USDA ASCS frame AQS-2MM-243, `schuylkill_081271_aqs_2mm_243`, 1:20,000. Full TIFF: [PASDA](https://www.pasda.psu.edu/pennpilot/era1970/schuylkill_1971/schuylkill_1971_photos_tif/schuylkill_081271_aqs_2mm_243.tif) | Public domain (USDA) | "USDA aerial photo via PennPilot (PA DCNR / PASDA)" |
| `...-2008-naip` (3 views) | 2008 (tile `n_4007613_sw_18_1_20080902`; the service's TIME field says 200807, the tile name says 2 Sep 2008) | NAIP 2008 via [PASDA NAIP2008_WEB](https://imagery.pasda.psu.edu/arcgis/rest/services/pasda/NAIP2008_WEB/MapServer) | Public domain (USDA FSA) | "USDA NAIP imagery via PASDA" |
| `...-2018-pema` (3 views) | 2018-2020 cycle | PEMA orthoimagery, tiles 23002320PAN / 54002320PAS, [PASDA PEMAImagery2018_2020](https://imagery.pasda.psu.edu/arcgis/rest/services/pasda/PEMAImagery2018_2020/MapServer) | Commonwealth of PA public data, free from PASDA | "PEMA orthoimagery via PASDA" |
| `...-2021-pema` (3 views) | 2021 (Cycle 2) | PEMA tile 23002320PAN, [PASDA PEMAImagery2021_2023](https://imagery.pasda.psu.edu/arcgis/rest/services/pasda/PEMAImagery2021_2023/MapServer). Source TIFF: [23002320PAN_PEMA_2021.zip](https://www.pasda.psu.edu/download/pema/pema_imagery/cycle2/TIF/North/2021/Survey_Feet/20000000/23002320PAN_PEMA_2021.zip) | PA public data, free from PASDA | "PEMA orthoimagery via PASDA". The both-sites view has a thin green seam line near its bottom edge (in the service itself); prefer the 2018 view there. |
| `...-lidar-hillshade` (3 views) | lidar 2017-2020 | USGS 3DEP lidar hillshade, [PASDA USGS_Hillshade2017_2020](https://imagery.pasda.psu.edu/arcgis/rest/services/pasda/USGS_Hillshade2017_2020/MapServer), contrast-stretched | Public domain (USGS) | "USGS 3D Elevation Program lidar, via PASDA" |

Views:
- `al-mar-both-sites-*`: 1300 x 900 m.
- `holmes-slope-*` and `no2-slope-*`: 500 x 375 m, centred on each site.

Not used: Esri World Imagery (view-only terms) and Google imagery.

## Do USGS EarthExplorer single frames or NHAP/NAPP cover the sites?

### Takeaway
I could not search EarthExplorer anonymously. The M2M API refused the request, so no entity IDs are recorded. The PennPilot USDA frames from 1959, 1969 and 1971 are the best free photos found for the mining years. The historicaerials.com viewer shows which years are available but prohibits screen captures.

### Cited Findings
- An anonymous M2M `scene-search` request (dataset `aerial_combin`, box around the sites) returned `"errorCode": "UNAUTHORIZED_USER"`, "Unable to validate user API permissions" — [USGS M2M API](https://m2m.cr.usgs.gov/api/api/json/stable/scene-search) (tested 3 Dec 2026).
- USGS Aerial Photo Single Frames holds about 2.96 million frames from 4/1937 to 9/2014. They can be searched, previewed and downloaded through EarthExplorer. — [USGS EROS Aerial Photo Single Frames](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-aerial-photography-aerial-photo-single-frames)
- EarthExplorer offers guest or registered login, and downloads require a login — [data.gov listing](https://catalog.data.gov/dataset/aerial-photo-single-frames); [EarthExplorer user guide (NWCG)](https://fsapps.nwcg.gov/gtac/CourseDownloads/Training/Remote_Sensing/ORSI/Tutorial/story_content/external_files/EarthExplorer_UG.pdf)
- NAPP is a separate EROS collection — [USGS NAPP](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-aerial-photography-national-aerial-photography-program-napp)
- In the historicaerials.com viewer, clicking "aerials" lists the available years for the map centre. Its policy says copying imagery "via unauthorized methods such as printing or screen capture are prohibited." Imagery can be bought as JPEG, PNG or GeoTIFF. — [HistoricAerials viewer](https://www.historicaerials.com/viewer)
- PennPilot holds these frames over the sites:
  - 1950: frames `northumberland_081450_aqo_3f_128` and `_129` (14 Aug 1950, before the 1955 window).
  - 1959: `northumberland_060859_aqo_2w_99` and `_100`.
  - 1969: `northumberland_101869_aqo_8kk_116`.
  - 1971: `schuylkill_081271_aqs_2mm_243`.
  - Full-resolution TIFFs are on PASDA (URLs in the table above).
  — [PASDA PennPilot](https://www.pasda.psu.edu/pennpilot/)

### Inferences
- The 1971 Schuylkill frame shows both sites well inside the frame, not at its edge. Only the far-west part of the both-sites view runs off the frame (the black border and the "8-12-71" date stamp).
- EarthExplorer single frames or NHAP/NAPP may cover the sites, especially NHAP (about 1980-87) and NAPP (1987-2004). That needs a free EROS login search by the user.

### Gaps
- No EarthExplorer entity IDs or dates: search needs a login, and the M2M API needs an approved API token.
- No list of historicaerials.com years: the viewer is a JavaScript application, and I did not use it interactively. Its images cannot be reused without buying them.

## Best-resolution PennPilot frames: what they show

### Takeaway
The 1971 frame (1:20,000, about 0.6 m per pixel) gives the clearest view of No. 2. A small bright clearing sits exactly on the mapped openings, a year after closure. The 1969 frame shows small light spots there, but at 1:40,000 (about 0.85 m per pixel) the detail is poor. The 1959 frame is a clean "before" view of both sites under forest. Holmes Slope shows no obvious surface plant in 1969 or 1971; there is only a small clearing just NE of the mapped mouth in 1971.

### Cited Findings
- Frame sizes: 1959 frame is 7530 x 7495 px; 1969 is 11116 x 11092 px (north to the right in the original); 1971 is 7470 x 7515 px. — [PennPilot TIFFs on PASDA](https://www.pasda.psu.edu/pennpilot/)
- Registration method (my own work; the frames are not orthorectified): I matched each frame to the PEMA ortho using the rail loop's crossing of Route 61 and the loop's curve, applying scale only with no rotation. The same anchor puts the 1971 clearing on the No. 2 coordinates, the 1959 and 1971 disturbed ground SW of Holmes on today's pond area, and the rail-loop curves in agreement across all dates. Estimated error is about ±30 m. The captions say "approximate".

### Inferences
- No. 2 (1967-70) left a small cleared work area, still bare in Aug 1971. Today it is wooded (2018 and 2021 PEMA). The lidar shows a low spoil or fill pad just south of the openings.
- Holmes Slope (1960-67) sat at the edge of older disturbed ground. Today a dirt road runs across the mapped mouth. The lidar shows irregular pits and hummocks about 40-80 m W and NW of the air shaft, which may be collapsed openings or old workings. This needs ground checking.

### Gaps
- There is no 1962-1966 frame of Holmes Slope while it was working. The USDA flights in hand are 1959, 1969 and 1971.
- The 1977 USGS orthophotoquad (Mount Carmel, topoView item 171590) was not made into a finished image here. Its earlier crops are in the earlier `aerials/` scratch folder.

## LiDAR hillshade and modern context

### Takeaway
The 2017-2020 USGS 3DEP lidar hillshade from PASDA has much better contrast than the 3DEP multidirectional ImageServer render, so I used the PASDA version. PEMA 2018-20 and 2021 orthos and NAIP 2008 are public context images.

### Cited Findings
- PASDA publishes these services: PEMAImagery2018_2020, PEMAImagery2021_2023, PAMAP_cycle1/2, PAMAP_Hillshade, USGS_Hillshade2017_2020 and NAIP 2004-2024 — [PASDA imagery services](https://imagery.pasda.psu.edu/arcgis/rest/services/pasda)
- 3DEP ImageServer offers Hillshade Multidirectional and Hillshade Gray rendering functions. I tested both; they came out washed out at this scale. — [USGS 3DEP ImageServer](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer)

### Gaps
- The PAMAP cycle 1 export came out in false colour and was not used.

## Ground-level photos (Mapillary, Street View, Commons)

### Takeaway
No ground-level photo of either site was found. Wikimedia Commons has nothing within 1.3 km except NAIP tiles and Route 61 road photos taken 1.5 km or more away. Both sites are in woods about 250 m (No. 2) and 750 m (Holmes) west of Route 61, so roadside imagery is unlikely to show them.

### Cited Findings
- A Commons geosearch (3 km radius) found NAIP tiles M 4007613 sw (about 1.3 km away) and "PA 61 nb, Kulpmont (1), July 2023" (about 1.5 km away), plus other Kulpmont, Marion Heights and Strong street photos — [Commons API geosearch](https://commons.wikimedia.org/w/api.php?action=query&list=geosearch&gscoord=40.7838|-76.4535&gsradius=3000&gsnamespace=6)

### Gaps
- Mapillary was not checked: its API needs an access token.
- Google Street View along Route 61 near 40.7840, -76.4480 was not checked: it needs an interactive browser. Google imagery could not be reused anyway.
