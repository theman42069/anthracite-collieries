# Al-Mar Coal Co.: PA DEP GIS records, state report listings and trade directories (1955-1975)

Scripts and raw query output are in `C:/Users/thoma/AppData/Local/Temp/claude/s/238868842339/scratchpad/dep_dir/` (q.py, w.py and e.py are point/buffer and attribute queries against gis.dep.pa.gov).
DEP REST root: https://gis.dep.pa.gov/depgisprd/rest/services
"Local report" means the OCR text at `C:/Users/thoma/AppData/Local/Temp/claude/s/238868842339/scratchpad/reports/<year>.txt` (PA Anthracite Division annual reports). "IA" means the Internet Archive scan of the same report.

## Q1. Do PA DEP GIS layers show openings, permits or AML features for Al-Mar (No. 2 Slope near 40.78400, -76.45066, and Holmes Slope)?

### Takeaway
Yes. DEP's GIS has three historic Al Mar underground permits and six mapped Al-Mar openings. It also has two mined-out-area polygons, last mined in 1970, digitized from mine map BMSA_0017 ("Alaska" operation, "Almar Coal Co", 9 & 10 Vein). One mapped drift lies exactly on the No. 2 Slope coordinate. The earliest permit, No. 19494 "Deitz" (19 Aug 1960), covers a block about 500-600 m **west** of No. 2 Slope. That date and place match Holmes Slope (1960 to March 1967). A DEP AML "open shaft/mine entry" (feature 3661-13) lies on that western block.

### Cited Findings
**Historic underground permits** (layer DMO Mining Permits Coal Underground (Historic), source "Anthracite Historic Mylars - PSU"). [Layer](https://gis.dep.pa.gov/depgisprd/rest/services/DistrictMiningOperations/DMO_MiningPermitsCoalUndergroundHistoric/FeatureServer/0)
- Permit **19494**, mine name **"Deitz"**: Al Mar Coal Co., 436 West Third St, Mount Carmel 17851. Issued **1960-08-19**, Primrose seam, Mylar ID 20042. Polygon bbox: lat 40.78309-40.78532, lon -76.45965 to -76.45563 (centre about 40.7842, -76.4576).
- Permit **666M038**, mine name "Al Mar": Al Mar Coal Co., same address. Issued **1967-06-30**, Primrose seam, Mylar 19532. Bbox: lat 40.78309-40.78690, lon -76.45967 to -76.45522. This is the same western area as 19494.
- Permit **667M040**, mine name "Al Mar": Al Mar Coal Co., same address. Issued **1967-06-30**, Primrose seam, Mylar 19539. Bbox: lat 40.78261-40.78662, lon -76.45289 to -76.44841. This block **contains the No. 2 Slope mouth** (-76.45066).
- No DEP permit was found under K. & B., Bar Mac/Bar-Mac, D. & Z. or Swift in the underground or anthracite surface historic permit layers. These were attribute LIKE queries run statewide.

**Mapped openings** (layer DMO Coal Mine Shaft Entries). All six are OPERATION "Alaska", OPERATOR "Almar Coal Co", MAP_SOURCE BMSA_0017, status Abandoned, seam "9 Vein", collection DEP Pottsville, digitized by HACC-MMG. [Layer](https://gis.dep.pa.gov/depgisprd/rest/services/DistrictMiningOperations/DMO_MineShaftEntriesCoalUnderground/FeatureServer/0)
- Drift at **40.78400, -76.45065**. This is the No. 2 Slope coordinate exactly.
- Shaft at 40.78569, -76.45181.
- Drift at 40.78500, -76.45379.
- Drifts at 40.78461, -76.45405 and 40.78455, -76.45408. These are a pair.
- Shaft at **40.78358, -76.45629**. It lies inside the 1960 "Deitz" permit block 19494.
- The DMO Mine Portals (Historic) layer and the eMapPA "Mylar Mine Portals and Seam Elevations" layer have unattributed points (MINES_ID 0) at 40.78412, -76.45072 (No. 2), 40.78382, -76.45617 (western shaft) and 40.78193, -76.45333. [Layer](https://gis.dep.pa.gov/depgisprd/rest/services/DistrictMiningOperations/DMO_MinePortalsandSeamElevationsHistoric/FeatureServer/0)

**Mined-out areas** (layer DMO Mined Out Area Coal Underground, also eMapPA layer 75 "Digitized Mined Area"). Both polygons are "Alaska" / "Almar Coal Co", seam "9 & 10 Vein", **LASTMINED 1970**, BMSA_0017. [Layer](https://gis.dep.pa.gov/depgisprd/rest/services/DistrictMiningOperations/DMO_MinedOutAreaCoalUnderground/FeatureServer/0)
- Polygon 1: bbox lat 40.78169-40.78720, lon -76.45709 to -76.44640. It spans both the western (Holmes?) area and the No. 2 area.
- Polygon 2: bbox lat 40.78387-40.78556, lon -76.45190 to -76.45009. It is directly at No. 2 Slope.
- The neighbouring polygons are Alaska Colliery, P.A.C. & I. Co., Excelsior seam, last mined 08/21/1945 (BMSA_6479-002).

**AML inventory** (eMapPA_External layers 2, 36, 73 and 74). [Service](https://gis.dep.pa.gov/depgisprd/rest/services/emappa/eMapPA_External/MapServer)
- AML point feature **3661-13**: "Entry Point/Opening", problem code "03 Open Shaft/Mine Entry", status Abandoned, priority undetermined, at **40.78470, -76.45567**. It sits on the east edge of permit block 19494. It is about 135 m from the western Al-Mar shaft and about 135 m from the drift pair.
- AML point feature **3661-14**: "30 Mine Entry", priority 2 (Health or Safety), unreclaimed, at 40.78927, -76.45514. This is about 500 m north of the Al-Mar workings.
- AML inventory sites covering the area include **PA 3661 "St. Mary's Cemetery East"** (14 features, 11 reclaimed; bbox 40.78126-40.79555, -76.46547 to -76.45290). Others are PA 1596 "Alaska" (9 features), PA 1591 "Strong" (19), PA 3205 "Shamokin South" (32), PA 3607 "Kulpmont South" and PA 3612 "Mt. Carmel Junction".
- AML Inquiry (complaint) records nearby:
  - Complaint 203004, "AML Shaft or Slope", at 40.78732, -76.45146, received about May 1993, AML site 3661.
  - Complaint 203598, "AML Shaft or Slope", at 40.77657, -76.44734, about Dec 1994, site 3205.
  - Several mine-subsidence complaints from 1993-2016 under site 3661/1591.
- No deep-mine reclamation project, mine drainage treatment, orphan discharge or current Underground Mine (CMO) facility was returned within 1.2 km of 40.7840, -76.4535 (eMapPA layers 21, 40, 258, 61, 53, 35, 275 and 209 returned 0 features).

**Other "Holmes Slope" permits in the DEP layer.** None of them is in the Al-Mar area.
- 662M030 Knorr & Giest Coal Co., Valley View, 1962 (near 40.608, -76.42). This is Schuylkill County, not Mount Carmel.
- 18209 "Hendricks Holmes Slope", Llewellyn, 1958.
- 1978302 Halfway Coal Co., Ashland, 1979.
- 667M013 B & B Coal Co. "Holmes Vein", 1967 (near 40.780, -76.397).
- "Holmes # 10" permits of 1957-69 west of Shamokin (Little Rock, Alarcon, F. W. Arasin, Banks Coal).

### Inferences
- **Holmes Slope location (strong inference, not proven).** Permit 19494 bears Deitz's name and is dated 1960, the year Al-Mar's Holmes Slope first appears in the state reports. It covers the block centred near 40.7842, -76.4576. The shaft mapped at 40.78358, -76.45629, the drift pair at 40.7846, -76.4541 and AML open entry 3661-13 at 40.78470, -76.45567 are the best candidates for the Holmes Slope opening. Mine map BMSA_0017 should be checked to say which opening was "Holmes Slope".
- Permit 666M038 (1967) re-covers the 19494 block, and 667M040 (1967) covers No. 2 Slope. This fits Holmes Slope closing in March 1967 and No. 2 Slope starting in 1967. It also suggests that both were permitted, or re-permitted, in the 1966-67 renumbering (the "666M"/"667M" prefixes).
- **Meaning of "Holmes".** The DEP mylar index uses "Holmes # 10" and "Holmes Vein" as mine names on Primrose-seam permits, and the BMSA_0017 polygons say "9 & 10 Vein". So "Holmes Slope" very likely means a slope on the **Holmes vein**, a bed between the Mammoth and Primrose. The name describes the seam, not an owner named Holmes. That explains why several unrelated operators had a "Holmes Slope", including C. & C. Coal Co. in District 23 in 1960. A Schuylkill-area report calls the Holmes bed the "Holmes (or Palmer)" bed lying below the Primrose (Lyman, via search snippet; not checked for the Western Middle field).
- DEP labels the operation "Alaska" because the workings are in the old Alaska Colliery (P.A.C. & I. Co.) tract.

### Gaps
- Federal e-AMLIS (amlis.osmre.gov) is now a JavaScript (Blazor) app. Its problem-area pages could not be queried by script, and the GeoMine config gave no service URLs. DEP's AML layer carries PA problem-area numbers (PA 3661, 1596, 1591, 3205), which presumably match e-AMLIS PA problem-area IDs, but this was not confirmed.
- The DMO Coal Mine Shaft Entries layer does not label which opening is Holmes Slope vs No. 2 Slope. The mine map BMSA_0017 (DEP Pottsville / PA Mine Map Atlas) needs to be viewed.
- The permit layer gives no K. & B. Coal Co. record, so it cannot show a 1959 K. & B. to Al-Mar link.

## Q2. Do Keystone Coal Buyers Manual / Keystone Coal Industry Manual (1960s) list Al-Mar, K. & B., D. & Z., Swift Coal Sales or Bar Mac?

### Takeaway
No listing was found. No searchable 1960s Keystone text could be reached. HathiTrust full-text search returned a Cloudflare bot challenge, which was not bypassed. The Google Books API had used up its daily quota. Internet Archive full-text search found none of these names in any Keystone volume.

### Cited Findings
- The series ran as "Keystone coal buyers manual" (earlier "Keystone coal buyers catalog and mine directory") from 1935 to 1968, with a "Directory of mines". [TAMU catalog](https://libcat.library.tamu.edu/Record/in00000594297)
- WVU holds a 1968 Keystone Coal Buyers Manual (J. Davitt McAteer Papers). [WVU archives](https://archives.lib.wvu.edu/repositories/2/archival_objects/111788)
- An Internet Archive full-text search for "Al-Mar Coal", "Al Mar Coal", "Almar Coal", "Bar-Mac Coal" and "Bar Mac Coal" returned only the PA Anthracite Division annual reports (below) and unrelated dictionaries. No Keystone or Bureau of Mines directory came up. [IA search](https://archive.org/search?query=%22Al-Mar+Coal%22&sin=TXT)

### Inferences
- Al-Mar was a 5-7-man deep mine. Keystone's mine directory usually listed tonnage-significant shippers, so small truck mines of this kind are often absent. This is an inference only.

### Gaps
- Keystone 1960-1968 editions need checking in person or through a library login (HathiTrust, search-only). Search for "Al-Mar", "Bar-Mac", "D. & Z." and "Swift Coal Sales".

## Q3. Do U.S. Bureau of Mines Minerals Yearbook or directories list Al-Mar or Bar Mac?

### Takeaway
Nothing was found. The 1965 Minerals Yearbook anthracite chapter is online (UW-Madison digital collection), but search hits show only aggregate statistics, not lists of individual small operators.

### Cited Findings
- The Minerals Yearbook 1965, Pennsylvania anthracite chapter, reports production of 14.9 million tons, down 14% from 1964. No operator-level lists turned up in search results. [UW digital collection](https://search.library.wisc.edu/digital/AWA7FEDXDVRYPW8E/text/AGUJCQQHN266CE8S)
- A Bureau of Mines information circular catalogs microfilmed maps of 75 major mines and one independent mine in the Western Middle field. It may index Alaska-tract maps, but was not checked for Al-Mar. [CDC stacks PDF](https://stacks.cdc.gov/view/cdc/206240/cdc_206240_DS1.pdf)

### Gaps
- The Bureau of Mines "Directory of anthracite mines" / "Anthracite operators" lists of the 1960s were not found online in searchable form.

## Q4. What do the 1955-1970 state reports give for Bar Mac, K. & B., Al-Mar, D. & Z. and Swift?

### Takeaway
The PA Anthracite Division reports confirm the following:
- Al-Mar Coal Co. is listed from the **1959** report (small-operator table, District 23) through the **1970** report.
- Its manager is Albert Deitz (also spelled "Dietz"), 436 W. Third St., Mount Carmel.
- Its mine was "Holmes Slope" in 1960-63 and "No. 2 Slope" by 1968.
- Bar-Mac Coal Co., Inc. ran the Bar-Mac Breaker at **Weigh Scales** (zip 17872, Shamokin area). Managers were Charles Greco (P.O. Box 412, Mount Carmel) in 1963-67, with "Bartol/Bartoli" names earlier.
- The Bar-Mac Breaker passed to **G. M. P. Coal Co., Inc. in September 1969**.

### Cited Findings
**Al-Mar Coal Co.**
- 1959 report (IA anthracite60penn):
  - "Al-Mar Coal Co." is the first name in the District 23 list of the small-operator table (Company / County / Production / Days / Employes).
  - The operator list has "Al-Mar Coal Co. 0", with "Albert Deitz" in the matching manager column. The symbol's meaning is uncertain.
  - The local 1959 OCR shifted Deitz onto the "Alessi Coal Co." row (1959.txt line 6743).
  - [IA 1959 report](https://archive.org/details/anthracite60penn)
- 1960 report (local 1960.txt about line 4031):
  - District 23, "AI-Mar Coal Co. / Holmes Slope DM Northumberland": 650 / 5,261 / 650, total 6,501 (a), with a second column of 7,350, 270 days, 7 men.
  - Footnote (a): "Coal prepared at D. & Z. Breaker, District 24."
  - The next entry is a separate "C. & C. Coal Co. / Holmes Slope DM Northumberland", 2,505 tons. So two different "Holmes Slopes" existed in District 23 in 1960.
- 1962 report (local 1962.txt line 3927): "Al Mar Coal Co. District 23 / Holmes Slope DM Northumberland", 11,261 (a), 303 days, 7 men.
- 1963 report (local 1963.txt lines 3883 and 3956): Al Mar Coal Co. / Holmes Slope, total about 13,528 tons, 312 days, 7 men. Note (a): "6,764 tons prepared at Bar Mac Breaker - District 24" and "6,764 tons prepared at D. & Z. Breaker - District 24".
- Operator lists, by year:
  - 1961: "23 Al Mar Coal Co. DM Albert Deitz Mt. Carmel".
  - 1963: "Albert Dietz, Mount Carmel".
  - 1964: "23 Al Mar Coal Co. DM Albert Dietz". The address "Pine Grove, R.D.2" on that OCR line is probably a row shift.
  - 1965: "30 Al Mar Coal Co. DM A. Dietz 436 W. Third St. Mount Carmel".
  - 1966: "23 ... 436 W. Third St. Mt. Carmel 17851".
  - 1967: "26 Al-Mar Coal Co. DM Albert Deitz 436 W. Third St."
  - 1969: "9 Al-Mar Coal Co. DM Alber Deitz 436 W. Third St. Mt. Carmel 17851".
  - [IA 1963](https://archive.org/details/anthracite64penn), [IA 1964](https://archive.org/details/anthracite65penn), [IA 1967](https://archive.org/details/anthracite68penn), [IA 1969](https://archive.org/details/anthracite70penn)
- 1968 report (local 1968.txt about line 3395): District 9, "Al-Mar Coal Co. / No. 2 Slope Northumberland", 8,270 (a), 312 days, 5 men.
- 1970 report: "9 Al-Mar Coal Co. DM Albert Deitz 436 W. Third St. Mt. Carmel 17851". [IA 1970 report](https://archive.org/details/anthracite71penn)
- Other Deitz names in the reports are **probably different firms or row shifts**:
  - "Grego & Deitz Coal Co." (Stanley Grego, 836 W. Spruce St., Shamokin), 1961-69.
  - "Deitz & Co." (Ashland area), 1955.
  - In 1962 the local OCR puts "Albert Deitz, Centralia" on Allen Mining Co. and "George Kostishak, Frackville" on Al Mar. This is a row shift.
  - In 1968 "Albert Deitz, 1349 Chestnut St. Kulpmont" sits on American Silt Processing Co. This is likely another row shift.
  - In 1970 "Albert Deitz, 419 Center St. Taylor" appears in local 1970.txt line 4447. This is likely a row shift, because the IA 1970 text has Al-Mar at 436 W. Third St.

**Bar-Mac Coal Co. / Bar-Mac Breaker**
- Listed as "Bar-Mac Coal Co. BP" (District 24) in the **1955** report, and every year to 1968. [IA 1955](https://archive.org/details/anthracite56penn)
- Breaker lists give the breaker as "Bar-Mac Breaker / Bar-Mac Coal Co. / **Weigh Scale(s)**":
  - 1957 (local line 6675), 1959, 1961, 1963 (local 6338), 1965, 1967 and 1968.
  - The 1968 line includes zip **17872** (the Shamokin postal zone).
  - [IA 1967](https://archive.org/details/anthracite68penn)
- Managers in the operator lists:
  - 1958: "Walter Bartol", town OCR'd "Llewellyn". Low confidence.
  - 1959: "Paul Barrall, Paxinos". Probably a row shift.
  - 1962: "Gene Bartoli, Shamokin".
  - 1963: "Charles Greco, Atlas".
  - 1964: "Charles Greco, Mt. Carmel".
  - 1965: "C. Greco, P.O. Box 412, Mount Carmel".
  - 1967: "Charles Greco, Box 412, Mt. Carmel".
  - 1968: "David Wenrich, R.D. 1" in IA, but "G. Stenulis" in local OCR. Both are likely shifted.
  - Adjacent rows in 1965-67 list a separate "Bartoli Construction Co."
- From 1960 the company is styled "Bar-Mac Coal Co., Inc." (local 1960.txt line 4155). A 1962 footnote reads "(g) Formerly Bar Mac Coal Co., Inc."; it is unclear which entry it qualifies.
- 1969 report:
  - Footnote (f): "Breaker formerly operated by Bar Mac Coal Co. - worked 223 days with 5 employes - changed to G.M.P. Coal Co. in September 1969."
  - The breaker list has "G. M. P. Breaker * … * Formerly the Bar-Mac Breaker".
  - G. M. P. Coal Co. is listed as "G. B. Gangloff, R.D. 1, New Ringgold" in 1969, and at "530 E. Seventh St., Mt. Carmel" in 1970.
  - Sources: local 1969.txt lines 3825, 5405, 5589 and 5088; local 1970.txt line 4612; [IA 1969](https://archive.org/details/anthracite70penn).

**D. & Z. Coal Co. / D. & Z. Breaker**
- Breaker lists give "D. & Z. Breaker / D. & Z. Coal Co. / Weigh Scale(s)" in 1959, 1960 and 1961 (local 1961.txt line 6279).
- Operator lists give "D. & Z. Coal Co. B, Michael Dadura, Llewellyn" in 1955, "Paul Clouser" in 1956 and "Fred Dallabrida, Mount Carmel" in 1959. Row-shift risk applies to all three.

**Swift Coal Sales / Swift Breaker**
- Breaker list: "24 Swift Breaker / Swift Coal Sales / Paxinos" (1957 local line 6851; also 1959 and 1960).
- Operator-list managers (all shift-prone): "W. H. Thoms, Shamokin" (1955), "Thomas J. Palembas, Mt. Carmel" (1957) and "John W. Butcavage, Minersville" (1959).
- An "Adam Swift, Paxinos R.D." appears next to "Sussex Coal Co." in 1957, and next to "Susquehanna Collieries … Adam Swift, Cumbola" in 1955. These are possibly the Swift family. This is an inference.

**K. & B. Coal Co.**
- 1955-56 operator lists have several K. & B. entries with garbled managers:
  - 1955: "K. & B. Coal Co. @, John Deitrick".
  - 1956: "K. & B. Coal Co. @ John Deitrich, Locust Dale"; "K. & B. Coal Co. DM (Dist. 23) Alex Danelewicz, Kulpmont"; "K. & B. Coal Co. (24) Frank Kozik, Kulpmont"; "K. & B. Coal Co. @ Marcel Kerstetter".
  - The Juscavage rows directly above show the names are shifted by about one row, so none of these can be assigned reliably.
- 1959 report:
  - Production table (local 1959.txt lines 4161-4165) shows "K. & B. Coal Co. - Northumberland 2,756 2,367 … 3,992 g 4,350 … 200 days 7 men", followed by "Holmes Slope - Northumberland … 6,068 a 8,725" and other rows.
  - The OCR row order cannot show whether Holmes Slope belongs to K. & B. or to the next operator.
  - The IA operator list has two entries: "K. & B. Coal Co. DM" and "K. & B. Coal Co. ©". [IA 1959](https://archive.org/details/anthracite60penn)

### Inferences
- Al-Mar already appears in 1959 as a small operator, so the company predates the 1960 start of its own Holmes Slope. In the 1959 report Al-Mar and K. & B. are listed side by side as separate firms. This weakens, but does not rule out, the idea that K. & B.'s Holmes Slope passed to Al-Mar in 1960. Al-Mar's permit 19494 dates from **19 Aug 1960**.
- "Bar-Mac" is plausibly built from the names of its principals; Bartol/Bartoli names appear as managers in 1958-62. This is unproven.
- "Al-Mar" is plausibly built from personal names, such as **Al**bert plus a partner or relative "**Mar**…". No source states this.

### Gaps
- The owner, as opposed to the manager, of Bar-Mac Coal Co., Inc. is not stated in the reports.
- No exact location of the Weigh Scales breaker was found in DEP GIS: the Mineral Preparation Plant layer returned nothing near the site. This was not searched separately around Weigh Scales.
- The meaning of "Al-Mar" was not found in any source.

## Q5. Other online records of "Al-Mar Coal" / "Almar Coal" (PA Bulletin, courts, compensation decisions, federal health and safety 1970-71)

### Takeaway
None found. Web searches for "Al-Mar Coal", "Almar Coal" and "Albert Deitz" with Mount Carmel/coal returned nothing relevant. Internet Archive full text has the name only in the PA annual reports.

### Cited Findings
- A general web search returned no Al-Mar hits. The 2024 DEP active-permit list has no Al-Mar entry. [DEP 2024 operators list](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Annual_Reports/AnthraciteAnnualReports/2024/2024AnthraciteOperatorsAddressInformation.pdf)
- Internet Archive full-text search for "Almar Coal" returned only an 1851 newspaper OCR false hit. [IA search](https://archive.org/search?query=%22Almar+Coal%22&sin=TXT)

### Gaps
- The PA Bulletin did not exist before 1970, and the earliest issues are not well indexed online. Workmen's compensation decisions and MESA/USBM 1970-71 inspection records (pre-1978 MSHA data are not in the public MSHA mine-data set) were not found. These would need archival requests.
