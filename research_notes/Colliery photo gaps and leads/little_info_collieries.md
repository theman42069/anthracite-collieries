# Little-info collieries: history, operators and dates (thinnest 11 of the gaps list)

Scope: the 11 thinnest entries of `anthracite-database/tools/colliery_gaps.md` (info score under 9.7): Preston No. 1, Preston No. 2, Cuyler, Kohinoor, Furnace, Girard, Turkey Run, Plank Ridge, Packer No. 4, Kehley Run, William Penn. Preston No. 3 (score 7.5) was checked, but its map entry already holds most of what was found, so it gets no section of its own.

Method: I downloaded the full OCR text of the Pennsylvania anthracite mine inspector reports for 1869 to 1896 (Internet Archive items `reportofinspecto0000john` (1869), `reportsofinspect{1870..1896}penn` and `reportsinspecto02minegoog` (1873)), J. H. Zerbey, *History of Pottsville and Schuylkill County*, Vol. 2 (1936) (`jhzerbeyhistoryo0002jose`) and *History of Schuylkill County* (1907) (`historyofschuylk0001adol`, `historyofschuylk0002adol`), and searched them for every name. Each fact below is new or corrects the map data. Facts already in `collieries.geojson` are left out.

Citation notes:
- Links point to the Internet Archive item, with a search-inside query where that helps.
- Printed page numbers are given only where the OCR shows them.
- The OCR table layouts are often scrambled. Where an operator or a tonnage figure comes from a table column, it is flagged "(table alignment)" and should be checked against the page image.
- The inspector reports for 1897 onward are not online under the `reportsofinspect{year}penn` pattern (those downloads came back as error pages), so no post-1896 inspector facts are given.

Town and county check: every hit below is in the Mahanoy, Shenandoah, Girardville or Gilberton district of Schuylkill County, matched by the location the report gives. One name collision to note: in the 1895 report, "Girard colliery, formerly Ferndale", whose breaker was rebuilt by the Union Coal Company, is a different colliery and does not belong to Girard at Girardville ([1895 report](https://archive.org/details/reportsofinspect1895penn?q=%22formerly+Ferndale%22)).

## Ranking by how much was added

1. Preston No. 1: operator chain from 1859 to 1878, opening year (with conflicting versions), end (breaker machinery moved to No. 2 in 1878, merged into Bast), 1872 tonnage.
2. Preston No. 2: opening year (conflicting), first shipment in 1865, operator chain, merged into Bast (1878 or 1885), 1872 tonnage, daily output, 1877 fatality.
3. Cuyler: operators S. M. Heaton & Brothers, opening year (1865, or about 1862), sale to the P&RC&I in 1885, 1872 tonnage, mine description, 1880 and 1881 events.
4. Girard: a missing operator (Bertolet, 1897-98), the inspector's 1896 "absolutely abandoned" note, 1872 tonnage, and the 1891 double fatality.
5. Furnace: opening about 1868-69 by Atkins & Brother, mine layout, 1872 tonnage, and its later operators (Zerby, Gerber, Seaman, then the P&RC&I).
6. Plank Ridge: early operator Lee, Grant & Co., opening about 1860, the 100-yard shaft, and the 1877 conversion to the Buck Mountain and Skidmore veins.
7. Kehley Run: the July 26-27, 1880 disaster (three officials killed), the 1880 mine fire, and the flooding dispute with Kohinoor in 1881.
8. Kohinoor: operator Richard Heckscher & Co. (1870 to 1881 or later), the 1873 shaft description, 1872 tonnage, the 1880 gas explosion, slopes in 1888 and 1891, and bore-hole filling.
9. Turkey Run: early operators (George Johnson & Dovey in 1870; Haas, Brenizer & Co. in 1877), the 1870 mine description, the shared breaker, and the 1891 slope.
10. William Penn: the William Penn Coal Company by 1877, mine works in 1888, fatalities. Still no closing year.
11. Packer No. 4: an 1877 operator (Philadelphia Coal Co., table alignment), the 1891 gas explosion, and an 1895 foreman. Still no opening or closing year.

## What do the annual mine inspector reports say about each colliery (operator, output, opening or abandonment)?

### Takeaway
The 1869 to 1896 reports give named operators, 1872 tonnages and "years in operation" figures (which date the openings) for most of these collieries. They also record key events: the Kehley Run disaster of 1880, the abandonment of Girard by 1896, and the Packer No. 4 explosion of 1891. Most of these collieries appear only in lists after the 1880s, when they were folded into larger P&RC&I or Lehigh Valley operations.

### Cited Findings

**Preston No. 1 (Girardville, Butler Twp.)**
- In the 1869 Schuylkill County report's list of collieries, Buckley & Moody are the operators of "Preston, No. 1" at Girardville — [1869 Report of the Inspector of Mines, Schuylkill County](https://archive.org/details/reportofinspecto0000john?q=%22Preston%2C+No.+1%22)
- The 1870 report lists Preston No. 1 among the collieries inspected (index p. 168). The elevation table gives "Preston colliery, No. 1, at Girardsville" as 1,090 ft — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22Preston+colliery%22)
- The 1872 Ashland District table gives Preston No. 1, Girardsville, on P&RC&I land, operator Wm. Kendrick, 13,171 tons (table alignment) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Preston%2C+No.+1%22)
- The 1872 inspector described No. 1 and No. 2 as "twin collieries", with No. 1's engines and gangways credited to No. 2 — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22twin+collieries%22)
- Still listed with Nos. 2, 3 and 4 in the 1877 colliery list — [1877 report](https://archive.org/details/reportsofinspect1877penn?q=%22Preston%2C+No.+1%22)

**Preston No. 2 (Girardville)**
- The 1872 table gives Preston No. 2, Girardsville, on P&RC&I land, operator Wm. Kendrick, 54,010 tons (table alignment) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Preston%2C+No%2C+2%22)
- The 1872 description reads: 14 gangways open, more than 5,280 yards in all; 15 breasts working; three veins 52 ft thick together; 2 slope lifts and 4 water levels; ventilated by three steam fans — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Preston+%28No.+2%29+Colliery%22); the same text appears in the [1873 report](https://archive.org/details/reportsinspecto02minegoog?q=%22Preston+%28No.+2%29%22)
- Andrew Cosgrove, 45, was killed at Preston No. 2 while freeing a blocked battery of coal (1877) — [1877 report, p. 43-44](https://archive.org/details/reportsofinspect1877penn?q=%22Preston+No.+2+colliery%22)
- Preston No. 2 still appears in the 1888 colliery table, next to "do. 3" — [1888 report, p. ~212](https://archive.org/details/reportsofinspect1888penn?q=%22Preston%2C+No.+2%22)

**Cuyler (Raven Run)**
- Cuyler Colliery, Heaton & Brothers operators, at Raven Run on the Girard heirs' estate, "has been 10 years in operation" in 1872. It had drifts on the E and D veins, a slope 221 yards deep (121 yards below water level), and a 700-yard main tunnel — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Cuyler+Colliery%22)
- 1872 output: Cuyler, 41,617 tons (table alignment) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=Cuyler)
- Cuyler is listed among the inspected collieries in 1870 (index p. 168), elevation 1,360 ft, "Cuyler colliery, Raven Run" — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22Cuyler+colliery%22)
- Operator in the 1877 list: Heaton & Brothers (table alignment) — [1877 report](https://archive.org/details/reportsofinspect1877penn?q=%22Heaton+%26+Brothers%22)
- 1880 improvements: "Cuyler. Opened new level." — [1880 report, p. 23](https://archive.org/details/reportsofinspect1880penn?q=%22Cuyler.+Opened%22)
- 1881 fatalities at "the Cuyler colliery of S. M. Heaton & Co.": Thomas Delaney, 19, killed uncoupling a car at the foot of the breaker plane (April 25), and Matthew Burns, 20, who fell into hot pump water and died two days later (April 5) — [1881 report](https://archive.org/details/reportsofinspect1881penn?q=%22Cuyler+colliery+of+S.+M.+Heaton%22)
- By 1895 the water was pumped out of "Cuyler western slope", sunk in the Buck Mountain vein, and the slope was retimbered as part of Girard Mammoth (adds the vein and slope name to the existing note) — [1895 report](https://archive.org/details/reportsofinspect1895penn?q=%22Cuyler+western+slope%22)

**Kohinoor (west end of Shenandoah)**
- In 1870 the "Koh-i-noor shaft of Richard Heckscher, Esq." was praised as surpassing any similar structure in the state, worked "under the best English system"; elevation 1,240 ft — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22Koh-i-noor+shaft%22)
- 1873 description: Koh-i-noor Shaft, Richard Heckscher & Co. operators, west of Shenandoah City on the Gilbert estate. A double-cage shaft 140 yards deep on the south dip of the B seam, with workings driven under the Thomas Coal Company's tract; 140 inside hands — [1873 report](https://archive.org/details/reportsofinspect1873penn?q=%22Koh-i-noor+Shaft%22)
- 1872 output: Kohinoor, R. Heckscher & Co., 104,743 tons (table alignment) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=Kohinoor)
- The operator is still "Messrs. R. Heckscher & Co." in 1881. Fatalities that year: Michael Hinnegan (January 4, fall) and Philip Ryan (October 18, premature blast) — [1881 report](https://archive.org/details/reportsofinspect1881penn?q=%22Kohinoor+colliery+of%22)
- 1880: an explosion of gas at Kohinoor caused loss of life, a few days after the Kehley Run disaster. Kohinoor's workings, already holed through to Kehley Run, were made into an air intake during the fire — [1880 report](https://archive.org/details/reportsofinspect1880penn?q=%22explosion+of+gas+at+Kohinoor%22); [1881 report](https://archive.org/details/reportsofinspect1881penn?q=%22Kehley+Run+occurrence%22)
- 1881: water from Kehley Run broke into Kohinoor and stopped it for a time. A court then limited how high the water could rise in the Kehley Run old slope, so that the dam would not burst and flood Kohinoor — [1881 report](https://archive.org/details/reportsofinspect1881penn?q=%22flood+the+Kohinoor%22)
- 1888: a slope was sunk two lifts on the Seven-foot vein, with a tunnel north to the Buck Mountain vein — [1888 report, p. ~187](https://archive.org/details/reportsofinspect1888penn?q=%22At+Kohinoor+colliery%22)
- 1891: a new No. 5 slope was driven through rock from the Mammoth to the Seven-foot vein. Bore-hole filling of the old workings had been in use since 1887 to stop surface subsidence under houses — [1891 report, p. ~220](https://archive.org/details/reportsofinspect1891penn?q=%22Kohinoor+colliery%22)

**Kehley Run (north Shenandoah)**
- On the night of July 26-27, 1880, superintendent Jonathan Wasley, inside boss Frank Willman and John Reese, district superintendent of the P&RC&I collieries in the Shenandoah basin, were suffocated after entering old water-level workings that had been abandoned for more than fourteen years. Both suffocation accidents of that year were at Kehley Run — [1880 report, p. 23-24](https://archive.org/details/reportsofinspect1880penn?q=%22Kehley+Run+colliery%22)
- "The Kehley Run mine fire" was still being fought in 1880. The report includes a plan of the Kehley Run workings (p. 29) and a plan of the Kehley Run and Kohinoor collieries (p. 51) — [1880 report](https://archive.org/details/reportsofinspect1880penn?q=%22Kehley+Run+mine+fire%22)
- The 1881 report carries a sketch, "Kehley's Run Colliery", from the report of the Board of Directors of City Trusts for 1881 (Girard Estate), showing chain-pillar thicknesses of 40 to 90 ft — [1881 report](https://archive.org/details/reportsofinspect1881penn?q=%22Kehley%27s+Run+Colliery%22)
- "Kehley's Run" is still listed among the district's working collieries in the foremen tables for 1895 and 1896 — [1895 report](https://archive.org/details/reportsofinspect1895penn?q=%22Kehley%27s+Run%22); [1896 report](https://archive.org/details/reportsofinspect1896penn?q=%22Kehley%27s+Run%22)

**Furnace (north-east of Gilberton)**
- The 1870 inspection (April 25, 1870) describes "Atkins & Brother's Furnace colliery" near Gilberton, on the estate of the late Stephen Girard: two drift levels on the E vein, which dips 45° south — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22Furnace+colliery%22)
- 1872: Furnace Colliery, Atkins & Bro. operators, at Gilberton on the estate of John Gilbert and others, "3½ years in operation", which puts the opening at about 1868-69. Two drifts on the E vein (26 ft) and D vein (6 ft), ventilated by a furnace, 35 inside and 30 outside hands. (Note the conflict in estate: Girard in 1870, Gilbert in 1872.) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Furnace+Colliery%22)
- 1872 output: Furnace, 26,777 tons (table alignment) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=Furnace)
- Operator in 1877: Atkins Brothers (table alignment) — [1877 report](https://archive.org/details/reportsofinspect1877penn?q=%22Atkins+Brothers%22)
- Listed in the district foremen tables for 1895 and 1896 — [1895 report](https://archive.org/details/reportsofinspect1895penn?q=%22Cambridge+Furnace%22)

**Girard (Girardville)**
- 1872: Girard Colliery, Beatty & Garrettson operators, east of Girardsville on the Philadelphia city (Girard Estate) tract, "ten years in operation" (about 1862, against the map's 1863). A shaft 58 yards deep on the E vein to water level and a slope on the D seam — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Girard+Colliery%22)
- 1872 output: Girard, 40,425 tons (table alignment) — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=Girard)
- 1888: several tunnels were driven, 291 yards in all — [1888 report, p. 187-188](https://archive.org/details/reportsofinspect1888penn?q=%22At+Girard+colliery%22)
- March 17, 1891: Richard Paddock, 45, and William Mulhern, 24, were killed together while Paddock was ramming dynamite with an iron bar — [1891 report, p. ~212-213](https://archive.org/details/reportsofinspect1891penn?q=%22Girard+colliery%22)
- 1896: "Girard colliery, both inside and outside, is absolutely abandoned" (Sixth Anthracite District). This fits the 1895 flooding already on the map — [1896 report](https://archive.org/details/reportsofinspect1896penn?q=%22absolutely+abandoned%22)

**Turkey Run (Turkey Run village, between Shenandoah and Gilberton)**
- The 1870 inspection (December 9, 1870, report p. 181) describes "Geo. Johnson & Dovey's Turkey Run colliery", situated "east of Shenandoah City" on the estate of Bowers and others: a 156-yard drift tunnel to the vein and a 40-hp engine. (The report says "east"; the map puts it south-west of Shenandoah. Check this.) — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22Turkey+Run+colliery%22)
- Operator in the 1877 list: Haas, Brenizer & Co. (table alignment; the 1870 operator list has "D. B. Haas & Co.") — [1877 report](https://archive.org/details/reportsofinspect1877penn?q=%22Haas%2C+Brenizer%22)
- March 3, 1891: Joseph Powell, a dirt-bank driver, was killed when his mules and cars went off a bridge into the creek. In 1891 a new underground slope was being sunk from the head of the old Mammoth slope to the Seven-foot vein, about 1,021 ft long — [1891 report](https://archive.org/details/reportsofinspect1891penn?q=%22Turkey+Run+colliery%22)
- Listed in the foremen tables for 1895 and 1896 — [1896 report](https://archive.org/details/reportsofinspect1896penn?q=%22Turkey+Run%22)

**Plank Ridge (east Shenandoah)**
- 1870 (report p. 185): "William Grant & Lee's Plank Ridge colliery", east of Shenandoah City on the estate of White, Jourdan, Bowers & Lloyd. A shaft 100 yards deep and a slope 75 yards east of it — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22Plank+Ridge+colliery%22)
- 1872: Plank Ridge Colliery, Lee, Grant & Co. operators, on the eastern edge of Shenandoah on P&RC&I land, "12 years in active operation" (opened about 1860). The shaft worked the E and Seven-foot veins, with 40 breasts and 3 lifts, ventilated naturally and by a furnace — [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Plank+Ridge+Colliery%22)
- 1877: a tunnel was driven from the Mammoth to the Skidmore Seven-foot and Buck Mountain veins. The Mammoth coal would in future be taken out at the Indian Ridge shaft, and "the Plank Ridge colliery will be converted into a Buck Mountain and Skidmore colliery" — [1877 report, p. 31-32](https://archive.org/details/reportsofinspect1877penn?q=%22Plank+Ridge+Colliery%22)
- 1891: an airway was driven to "the Plank Ridge old Buck Mountain workings" from a neighboring shaft, so the Buck Mountain mine was old by then — [1891 report](https://archive.org/details/reportsofinspect1891penn?q=%22Plank+Ridge+old%22)

**Packer No. 4 (Lost Creek)**
- 1877 colliery list: Packer No. 4, operator Philadelphia Coal Company (table alignment; the Lehigh Valley Coal Co.'s Shenandoah-area collieries were then run under that name) — [1877 report](https://archive.org/details/reportsofinspect1877penn?q=%22Packer%2C+No.+4%22)
- August 22, 1891: Joe Pifer, 26, and Anthony Miskill, 45, were fatally burned by a gas explosion at Packer No. 4. The inspector blamed fire boss Bainbridge's failure to follow rule 7 — [1891 report](https://archive.org/details/reportsofinspect1891penn?q=%22Packer+No.+4%22)
- James Heaton was inside foreman at Packer No. 4 in 1895 — [1895 report, p. ~160-161](https://archive.org/details/reportsofinspect1895penn?q=%22inside+foreman+at+Packer+No.+4%22)

**William Penn (William Penn, West Mahanoy Twp.)**
- The William Penn shaft, under the direction of its proprietor S. E. Griscom, was ranked second in importance only to the Koh-i-noor in the Shenandoah basin (1870). Elevation table: "Wm. Penn colliery, S. E. Griscom, Esq", 1,073 ft — [1870 report](https://archive.org/details/reportsofinspect1870penn?q=%22William+Penn+shaft%22)
- By 1877 it was run by the William Penn Coal Company (map lists the company but gives no year) — [1877 report](https://archive.org/details/reportsofinspect1877penn?q=%22William+Penn+Coal+Company%22)
- 1888: it was called the best-ventilated colliery in the Fifth District, with four veins worked by four separate fans (inside foreman Richard Palmer). A $3,700 pump was added, and a tunnel was driven 623 ft from the Mammoth to the Buck Mountain and Lykens veins — [1888 report, p. 186-188](https://archive.org/details/reportsofinspect1888penn?q=%22William+Penn+colliery%22)
- The William Penn Coal Company was still a separate operator in 1895-96 (in the Sixth District casualty tables) — [1896 report](https://archive.org/details/reportsofinspect1896penn?q=%22William+Penn+Coal+Company%22)
- 1891 fatalities: George Rolin (September 2) and Joseph Martzucanis (October 2), both from going back to a shot — [1891 report](https://archive.org/details/reportsofinspect1891penn?q=%22William+Penn+colliery%22)

### Inferences
- "Years in operation" figures from 1872 imply these openings: Cuyler about 1862, Girard about 1862, Plank Ridge about 1860, Furnace about 1868-69.
- The Preston No. 1 and No. 2 workings were run as one twin operation by 1872. Both later went into Bast Colliery, so the map's "dates not found" can become roughly 1859/1863 to 1878/1885.
- Kehley Run's 1880 victims were P&RC&I officials, so the Reading may have had a hand in running Kehley Run in 1880, against the map's Thomas Coal Company. This is not confirmed.

### Gaps
- Exact page numbers for the 1872 and 1873 reports (their OCR does not carry clean page headers). The table figures need checking on the page images.
- No inspector report after 1896 could be fetched by the `reportsofinspect{year}penn` pattern, so closing years for William Penn, Packer No. 4, Kehley Run, Turkey Run and Furnace are still open.
- The 1880 report's account of when the Kehley Run fire started was not extracted. It is in Mr. Gay's Shenandoah district narrative (search "Kehley Run mine fire" in the 1880 item).

## What do county histories and newspapers add?

### Takeaway
Zerbey (1936) gives full operator chains for Preston No. 1 and No. 2, their merger into Bast, and a missing Girard operator. The 1907 *History of Schuylkill County* dates Cuyler to 1865 and its sale to the P&RC&I to 1885, and confirms the 1880 Kehley Run deaths. Furnace gets a chain of later operators from Zerbey's Gilberton section. Newspapers were not searched.

### Cited Findings
- **Preston No. 1**: original operators Buckley & Moodie, 1859-1864; Preston Improvement Co., 1864-1867; Kendricks, Dovey & Son, 1867-1869; Agard Moodie & Co., 1869-1871 (1868 in another passage); William Kendrick, 1871-1872; P&RC&I from 1872. In 1878 East and West Big Mine Run and Preston Nos. 1 and 2 were consolidated as the Bast Colliery — [Zerbey, Vol. 2, p. 586-587, 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+No.+1%22)
- **Preston No. 1, second version**: opened by the Preston Improvement Co. in 1862 in north-eastern Butler Township and worked until 1878, "when the machinery was removed from the breaker to Preston Colliery No. 2". It became P&RC&I property in 1872 — [Zerbey, Vol. 2, p. 640-641](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+Colliery%2C+No.+1%22)
- The 1907 history records a teamster "hauling coal from the old Preston No. 1 colliery to Preston No. 3, from which place it was shipped" — [History of Schuylkill County (1907), Vol. 2](https://archive.org/details/historyofschuylk0002adol?q=%22Preston+No.+1%22)
- **Preston No. 2**: brought into existence in 1863 by Buckley & Moodie, who retired in 1864; Preston Improvement Co., 1864-1868; Agard Moodie & Co., 1868-1872; P&RC&I from 1872 (bought from Wm. Kendrick, who held it from 1871). "In 1885 Preston No. 2 Colliery became a section of the Bast." — [Zerbey, Vol. 2, p. 586-587, 589, 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+No.+2%22)
- **Preston No. 2, second version**: opened in 1864 by the Preston Improvement Co., first shipment in 1865, then sold to W. J. Moody & Co., who held it until 1872. Average daily shipment above 400 tons — [Zerbey, Vol. 2, p. 641](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+Colliery+No.+2%22)
- **Cuyler**: "Early in 1865", with his brothers S. M. and R. C. Heaton, he [a Heaton brother of Ashland] opened the Cuyler colliery at Raven Run and ran it until 1885, when they sold their interests to the P&RC&I — [History of Schuylkill County (1907), biography](https://archive.org/details/historyofschuylk0001adol?q=%22Cuyler+colliery%22)
- **Girard**: the P&RC&I worked it until its lease expired in 1895. It was idle until the end of 1896. Benville P. Bertolet held control 1897-1898, then W. R. McTurk & Co. from 1899 — [Zerbey, Vol. 2, p. 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Girard+Colliery+commonly+called%22)
- **Furnace**: "Atkins Furnace Colliery", owned and operated by the Atkins Brothers on the hillside just south of Turkey Run. It was later operated by Harry Zerby, then leased by Mahlon Gerber of Tamaqua, then passed to P. S. Seaman of Frackville, and in 1936 was "now being worked" by the P&RC&I — [Zerbey, Vol. 2, Gilberton section (~p. 569)](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Atkins+Furnace+Colliery%22)
- **Kehley Run**: Reese "was finally killed by an explosion of gas in Kehley Run colliery, in July, 1880. Two other mine superintendents lost their lives at the same time." (The inspector calls it suffocation, not explosion.) — [History of Schuylkill County (1907), Reese biography](https://archive.org/details/historyofschuylk0001adol?q=%22Kehley+Run+colliery%22)
- **Kohinoor and Turkey Run**: Mr. Gable became outside foreman and superintendent of the Kohinoor, Turkey Run and West Shenandoah collieries on April 9, 1873. The 1907 text says all three were "using the same breaker", with 500-600 men and about 60,000 tons a month — [History of Schuylkill County (1907), Gable biography](https://archive.org/details/historyofschuylk0001adol?q=%22Kohinoor%2C+Turkey+Run%22)
- **Plank Ridge**: the 1907 history mentions "Branch No. 2, Plank Ridge Colliery" of a labor union, and a Plank Ridge Odd Fellows lodge (No. 880, 1874) in Shenandoah — [History of Schuylkill County (1907)](https://archive.org/details/historyofschuylk0001adol?q=%22Plank+Ridge%22)

### Inferences
- Zerbey's p. 640-641 Butler Township text reads like an older county history (probably Munsell 1881). Its dates (Preston No. 1 in 1862, No. 2 in 1864) differ from Zerbey's own Girardville chronology (1859 and 1863).

### Gaps
- Munsell (1881) was not located as a separate item, and its text was not checked. Zerbey p. 640-641 may copy it.
- The Pennsylvania Newspaper Archive was not searched in this pass (tool budget). Good leads: "Kehley Run" fire (1880, *Shenandoah Herald*), the Girard abandonment of 1895-96, and the closing of William Penn.
- A web search for the closing of William Penn Colliery found nothing useful.

## Are there conflicts between sources?

### Takeaway
Yes. Opening years for Preston No. 1 and No. 2, Cuyler and Girard differ by one to three years between sources. The year Preston No. 2 joined Bast differs (1878 against 1885). The 1880 Kehley Run deaths are called both suffocation and gas explosion.

### Cited Findings
- Preston No. 1 opening: 1859 by Buckley & Moodie ([Zerbey p. 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+No.+1%22)) against 1862 by the Preston Improvement Co. ([Zerbey p. 640-641](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+Colliery%2C+No.+1%22)). The 1869 inspector list names Buckley & Moody as operators ([1869 report](https://archive.org/details/reportofinspecto0000john?q=%22Preston%2C+No.+1%22)), against Zerbey's 1869 operator, Agard Moodie & Co. These may be the same firm.
- Preston No. 2 opening: 1863 by Buckley & Moodie ([Zerbey p. 586, 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+No.+2%22)) against 1864, first shipment 1865, by the Preston Improvement Co. ([Zerbey p. 641](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Preston+Colliery+No.+2%22)).
- Preston No. 2 into Bast: 1878 ([Zerbey p. 590, 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22consolidated+as+one+operation%22)) against 1885 ([Zerbey p. 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22became+a+section+of+the+Bast%22)). It was still listed separately in 1888 ([1888 report](https://archive.org/details/reportsofinspect1888penn?q=%22Preston%2C+No.+2%22)). The later date fits the inspector record better.
- Preston No. 2 operator 1868-72: Agard Moodie & Co. (Zerbey p. 611) against W. J. Moody & Co. (Zerbey p. 641) against Wm. Kendrick in the 1872 tonnage table ([1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Preston%2C+No%2C+2%22)).
- Cuyler opening: "10 years in operation" in 1872, so about 1862 ([1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Cuyler+Colliery%22)), against "early in 1865" ([1907 history](https://archive.org/details/historyofschuylk0001adol?q=%22Cuyler+colliery%22)).
- Girard opening: 1863 (map, Blase; [Zerbey p. 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Girard+Colliery+commonly+called%22)) against 1864 ([Zerbey p. 641](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Girard+Colliery%2C+one+of+the+collieries%22)) against about 1862 ("ten years in operation" in [1872 report](https://archive.org/details/reportsofinspect1872penn?q=%22Girard+Colliery%22)). Zerbey p. 641 also says the colliery was run "for a time by the Girard Estate" before the P&RC&I lease, against the Garretson/Beaty operators in the inspector report and on the map.
- Girard 1895-99: the map says it was idle 1895-1899 and reopened by McTurk on January 1, 1899. Zerbey adds Benville P. Bertolet, 1897-98 ([Zerbey p. 611](https://archive.org/details/jhzerbeyhistoryo0002jose?q=Bertolet)). The 1896 inspector called it "absolutely abandoned" ([1896 report](https://archive.org/details/reportsofinspect1896penn?q=%22absolutely+abandoned%22)).
- Kehley Run 1880 deaths: suffocation by gases in abandoned workings ([1880 report, p. 23-24](https://archive.org/details/reportsofinspect1880penn?q=%22Suffocated+by+Gases%22)) against "an explosion of gas" ([1907 history](https://archive.org/details/historyofschuylk0001adol?q=%22Kehley+Run+colliery%22)). The inspector is the primary source.
- Furnace estate: "estate of the late Stephen Girard" ([1870](https://archive.org/details/reportsofinspect1870penn?q=%22Furnace+colliery%22)) against "estate of John Gilbert and others" ([1872](https://archive.org/details/reportsofinspect1872penn?q=%22Furnace+Colliery%22)).
- Turkey Run location: "east of Shenandoah City" ([1870](https://archive.org/details/reportsofinspect1870penn?q=%22Turkey+Run+colliery%22)) against the map's "south-west of Shenandoah". The 1907 history puts Furnace "just south of Turkey Run" near Gilberton, which supports the map ([Zerbey](https://archive.org/details/jhzerbeyhistoryo0002jose?q=%22Atkins+Furnace%22)).
- Kohinoor and Turkey Run breaker: the 1907 history implies one breaker for Kohinoor, Turkey Run and West Shenandoah ([1907 history](https://archive.org/details/historyofschuylk0001adol?q=%22same+breaker%22)). The map (from Blase) dates the shared breaker to 1900. The 1907 biography describes conditions as of 1907, not 1873, so the two may agree.

### Inferences
- When the sources disagree on an opening year, the 1872 inspector's "years in operation" figure is the earliest written source. It tends to give the earlier year, possibly counting the first drift work.

### Gaps
- Not reached: the other 42 entries of the gaps list. In order: Preston No. 3 (checked only; no new major facts beyond the map), North Franklin No. 2, Hartford, Logan, Girard Mammoth, Stanton, Schuylkill, Draper, Glen Burn No. 1, Colorado, Glendon, Boston Run, Yatesville, Shenandoah Lost Creek, Lawrence, West Lehigh, Ellangowan, Elmwood, Continental, Greenback, Copley, Sioux, Bear Run, Primrose, Suffolk, Tunnel Ridge, Knickerbocker, North Franklin No. 1, and from the "has photos" table, Weston, Gilberton, Maysville, West Bear Ridge, West Shenandoah, Hammond, Natalie, North Mahanoy, East Bear Ridge, Shenandoah City, Hazel Dell, Maple Hill, Indian Ridge, Mount Carmel. The downloaded 1869-1896 report texts would serve many of these too. Draper and Gilberton both have short histories on Zerbey's Gilberton page (~p. 569).
