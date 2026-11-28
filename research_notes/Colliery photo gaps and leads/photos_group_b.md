# Historical photos: Ellangowan, Lawrence, North Franklin No. 1 and No. 2, Hartford, Primrose, Copley, West Lehigh

Scope: real historical images (photographs, postcards, halftones) that verifiably show each colliery or its breaker. The only photo already listed for each one is its 1958–59 PennPilot aerial, so none of the images below are already in `photos`.

Methods used:
- photo_finder.py, run once per colliery with "<Name> colliery" --from 1870 --to 1970. It searched LOC, Penn State newspapers, IA and Wikimedia Commons. DPLA was skipped because there is no API key.
- Internet Archive full-text search.
- Wikimedia Commons file search.
- UMBC ContentDM API (Bretz collection).
- Web searches.

photo_finder returned only newspaper text hits, plus one Wikimedia Commons page scan of an inspector's report table that mentions a different "Hartford colliery" in the Wyoming field. It found no photographs for any of the eight collieries.

## Does LOC, Penn State, IA, Wikimedia Commons, NYPL or UMBC Bretz hold a photo of each colliery?

### Takeaway
Only Ellangowan has verified historical photographs. They are a set of 1884 views of the breaker, its interior and its slate pickers, made for the U.S. National Museum and now in the Smithsonian Institution Archives. I found no verified photo for Lawrence, North Franklin No. 1, North Franklin No. 2, Hartford, Primrose, Copley (Park No. 1) or West Lehigh. Two Bretz views of Mahanoy Plane (UMBC) and one Smithsonian view of Mahanoy Plane may show the Lawrence breaker in the background, but none of them names it.

### Cited Findings

**Ellangowan (Shenandoah / Ellangowan, Schuylkill Co.): VERIFIED, high confidence**

Smithsonian Institution Archives, Acc. 11-006, 1884 glass negatives. All of these name "Ellangowan Colliery, Shenandoah, Schuylkill County, Pennsylvania".
- **"Ellangowan Colliery, Shenandoah, Schuylkill County, Pennsylvania"**: 1884 glass negative, Box 005, image no. MAH-2843. The search snippet gives no description. — [SIA record siris_arc_387341](https://siarchives.si.edu/collections/siris_arc_387341)
- **"Picking Slate and Bony Coal"**: 1884, credited to George M. Bretz. It shows boys and disabled men at the Ellangowan colliery picking slate and bony coal from the material coming down the chutes from the breaker. — [SIA record siris_arc_387333](https://siarchives.si.edu/collections/siris_arc_387333)
  - The colliery's history text already mentions an "1884 photograph now in the Smithsonian Institution Archives". That photo is **not** in its `photos` array, so it is a valid addition.
- **Halftone of the same slate-picker photo**: Bulletin of the U.S. National Museum, Plate XXX (p. 224), "Slate picking.—Boys and disabled men at the Ellangowan colliery…" (Cat. No. 59018, "From photograph"). — [IA: bulletinunitedst421891unit](https://archive.org/details/bulletinunitedst421891unit); also in [IA: apreliminarydes00dewegoog](https://archive.org/details/apreliminarydes00dewegoog) (Dewey, *A Preliminary Descriptive Catalogue of the Systematic Collections in Economic Geology*, 1891)
- **Plate XXIX of the same Bulletin**: captioned "Coal breaker.—The breaker at the Ellangowan colliery, Shenandoah… The loaded cars enter on the left, and the coal, after breaking, descends the chute and is run into the cars below" (Cat. No. 59143, "From photograph"). — [IA: bulletinunitedst421891unit](https://archive.org/details/bulletinunitedst421891unit)
  - **Conflict:** the same catalogue's object list gives No. 59143 to the "Kohinoor colliery breaker… (See Pl. XXXI)" and points Plate XXIX at No. 59016, the Ellangowan breaker. Look at the plate itself before using its caption.
- **The 1891 catalogue lists four Ellangowan breaker photographs** in the USNM coal exhibit:
  - (6) "Ellangowan colliery breaker, taken from the top of head frame, showing the coal and dirt planes" (59016, see Pl. XXIX)
  - (7) "exterior end and front view of breaker, showing coal pockets, railroad, and the manner of loading coal for market" (59140)
  - (8) "Interior of Ellangowan colliery breaker, showing the platform men at work" (59017)
  - (9) group of slate pickers (59018, see Pl. XXX)

  The source is [IA: bulletinunitedst421891unit full text](https://archive.org/stream/bulletinunitedst421891unit/bulletinunitedst421891unit_djvu.txt). The SIA negatives are probably these USNM photographs, but I could not open the SIA pages to match catalogue numbers.

Ellangowan details:
- **Date:** 1884
- **Archive:** Smithsonian Institution Archives (Acc. 11-006)
- **Item URLs:** siris_arc_387341 and siris_arc_387333 (above)
- **Direct image URL:** not obtained, because the SIA and si.edu pages returned a Cloudflare error and then a "request verification" bot check, which I did not bypass. Get the image from the halftone plates in the IA scans (page images in `bulletinunitedst421891unit`), or open the SIA page in a normal browser.
- **Rights:** a federal (Smithsonian / USNM) photograph from 1884, so public domain by age. Check SIA's stated usage conditions on the record.
- **Suggested credit:**
  - "George M. Bretz, 1884. Smithsonian Institution Archives, Acc. 11-006, image MAH-2843."
  - For the halftone: "Bulletin of the U.S. National Museum (1891), Plate XXX, via Internet Archive. Public domain."

**Lawrence (Mahanoy Plane, Schuylkill Co.): NOT VERIFIED (leads only)**
- lykensvalley.org has an article on the Lawrence Colliery, reprinted from Frank Blase, *Pottsville Republican & Herald*, Aug. 23, 1997. It carries one image, "An interior view from around 1900 of an early wood coal breaker". The caption does **not** say it is Lawrence, even though the file name is `CoalCastles-LawrenceColliery-001.jpg`. No credit is given for the image.
  - Source: [lykensvalley.org ?p=54963](https://lykensvalley.org/?p=54963)
  - Image: https://www.lykensvalley.org/wp-content/uploads/2023/03/CoalCastles-LawrenceColliery-001.jpg
  - Confidence that it shows Lawrence: low. If used: "Original source unknown."
- UMBC Bretz "Mahanoy Plane", c. 1884, albumen print, accession 75-04-466, Lossing Collection. I viewed it: the village, the plane rising up the hill with its engine house at the top, several steaming structures and railroad shops. No breaker is labelled, and I could not pick out the Lawrence breaker with confidence.
  - Rights: "may be protected… made available for non-commercial research and education"; ask UMBC for permission to publish.
  - Credit: "George M. Bretz, c. 1884. The Photography Collections, University of Maryland, Baltimore County."
  - Item: [UMBC georgebretz/id/152](https://contentdm.ad.umbc.edu/digital/collection/georgebretz/id/152). Image: https://contentdm.ad.umbc.edu/iiif/2/georgebretz:152/full/1200,/0/default.jpg
  - Confidence that it shows the Lawrence breaker: low.
- UMBC Bretz "Mahanoy Plane", c. 1880, accession 73-02-188, subjects "mine railroads; inclined planes". I did not view the image (the IIIF request returned no image). — [UMBC georgebretz/id/78](https://contentdm.ad.umbc.edu/digital/collection/georgebretz/id/78)
- Smithsonian NMAH Archives Center (AC 1002), a view of Mahanoy Plane around the turn of the 20th century. A blog repost says "a coal breaker rises in the distance", but it does not name the breaker. — [NMAH sova-nmah-ac-1002-ref2319](https://americanhistory.si.edu/collections/archival-item/sova-nmah-ac-1002-ref2319), via [wynninghistory.com](https://wynninghistory.com/2026/05/13/photograph-shows-the-village-of-mahanoy-plane/). I could not reach the NMAH page itself because of the same Smithsonian bot check.

**North Franklin No. 1 and No. 2 (Trevorton, Northumberland Co.): NOTHING FOUND**
- The only Trevorton colliery image I found is an undated J. R. Smith real-photo postcard, "Colliery Reservoir, Trevorton". It shows a reservoir, not the breaker, and does not name North Franklin. — [lykensvalley.org ?p=57780](https://www.lykensvalley.org/?p=57780)
- IA full text for "North Franklin colliery" turned up only 1900 strike news, a 1918 hailstorm item, the 1913 *U.S. v. Reading Co.* record and the 1937 Anthracite Coal Industry Commission report. None of them has a photograph. — [IA search](https://archive.org/services/search/beta/page_production/?service_backend=fts&user_query=%22North%20Franklin%20colliery%22)
- UMBC Bretz: 0 hits for "Trevorton".

**Hartford (Mahanoy City, 1859–1884): NOTHING FOUND**
- The only photo_finder hit was a Commons page scan of the 1879 inspectors' report. That scan names the Wyoming-region "Hartford colliery" in a table, which is a different colliery, and it has no picture of the breaker. — [Commons](https://commons.wikimedia.org/wiki/File:Reports_of_the_Inspectors_of_Mines_of_the_anthracite_coal_regions_of_Pennsylvania_for_the_year_1879_(1880)_(14577748317).jpg)

**Primrose (Mahanoy City): NOTHING FOUND**
- IA hits are newspaper items (Evening Herald 1896, 1898) and the Lehigh Valley Railroad's 1870 report, which records a 2.31-mile branch to "Primrose Colliery". None of these has an image. — [IA: LVRR_1870_Report](https://archive.org/details/LVRR_1870_Report)
- The Commons "Primrose Colliery" hits are an English colliery (Northumberland, UK), which is a different place.

**Copley / Park No. 1 (Bowmans, north of Mahanoy City): NOTHING FOUND**
- Coal Age (1939 index, 1953-03) mentions "Park No. 1 colliery", but the 1939 entry is a Delano Anthracite Co. Park No. 1. The 1943 Coal Age item is a "Park No. 1 colliery, Ashland" run by Rhoads Contracting, which is a different place. I found no halftone tied to the Mahanoy City Park No. 1. — [IA: sim_coal-age_1953-03_58_3](https://archive.org/details/sim_coal-age_1953-03_58_3), [IA: sim_coal-age_1943-02_48_2](https://archive.org/details/sim_coal-age_1943-02_48_2)

**West Lehigh (Shoemakers, north of Mahanoy City): NOTHING FOUND (a mine map only)**
- The 1886 inspectors' report contains a mine map with the caption "Abandoned Workings of West Lehigh Colliery – Skidmore Vein". It is a map, not a photograph. — [IA: reportsofinspect1886penn](https://archive.org/details/reportsofinspect1886penn)
- The Engineering & Mining Journal index for July–Dec 1891 lists "Fire in West Lehigh Colliery, Pa." This is text only, and I did not check it for an illustration. — [IA: sim_engineering-and-mining-journal_july-december-1891_52_index](https://archive.org/details/sim_engineering-and-mining-journal_july-december-1891_52_index)
- The Commons hit "Mawdsley v. West Lehigh Colliery Co." is a British firm, a different company.

### Inferences
- The Ellangowan photos were taken in 1884 for the U.S. National Museum's coal exhibit. They are listed in the 1891 USNM catalogue and survive as SIA Acc. 11-006 negatives, which makes this the best-documented set in this group. The Bulletin halftones (Plates XXIX and XXX) are the easiest public-domain copies to get.
- The 1884 Bretz/USNM set and the Smithsonian Acc. 11-006 negatives look like the same campaign as the well-known Kohinoor electric-light photographs taken in Shenandoah in the same year.
- Hartford (closed 1884) and West Lehigh (an early, small operation) are unlikely to have any surviving identified photograph.

### Gaps
- I could not open the SIA or si.edu pages because of a Cloudflare error and then a bot "request verification" page, which I did not bypass. So I do not have the direct image URLs, the descriptive notes for MAH-2843, or the exact usage terms.
- I did not inspect the Bulletin plate page images, so the plate numbering conflict between Pl. XXIX and Pl. XXXI is unresolved.
- I did not search LOC directly beyond photo_finder, which found 0 hits for each name. I did not run an NYPL search because its host did not resolve from here. DPLA was skipped for lack of a key.

## Do digitized mining magazines, reports or local histories carry a halftone of the breaker?

### Takeaway
Yes for Ellangowan: the 1891 U.S. National Museum Bulletin / Dewey catalogue has halftone plates of the Ellangowan breaker and its slate pickers. IA full-text search found no breaker halftone for the other seven in Coal Age, E&MJ, the inspectors' reports or the Geological Survey volumes.

### Cited Findings
- USNM Bulletin, Plates XXIX and XXX, Ellangowan breaker and slate picking. — [IA: bulletinunitedst421891unit](https://archive.org/details/bulletinunitedst421891unit)
- IA full-text hits for "Ellangowan breaker" were all text only: the Geological Survey annual reports for 1885–87, the 1910 mine inspector's report (Knickerbocker coal "now prepared at the Ellangowan breaker"), and the scrapbook *One Hundred Years of Anthracite*, which mentions the breaker's "destruction… by incendiaries". — [IA: onehundredyearso0000myro](https://archive.org/details/onehundredyearso0000myro), [IA: reportsofinspect1910penn](https://archive.org/details/reportsofinspect1910penn)
- Lawrence, Primrose, Copley, Hartford and West Lehigh: no halftone among the IA full-text hits (see above).

### Inferences
- The 1925 scrapbook *One Hundred Years of Anthracite* (onehundredyearso0000myro) might hold clipped photos. Its pages were not inspected, and the book is probably still in copyright or of unclear status.

### Gaps
- HathiTrust full text was not searched.
- I did not page through Coal Age or Mines and Minerals issues for Trevorton or Park articles. The 1953-03 Coal Age item about Park No. 1 and Springdale stripping is the best page to check next.

## Are there postcards on public dealer listing pages (cardcow, hippostcard)?

### Takeaway
No postcard of any of the eight collieries was confirmed. CardCow search returned pages too short to contain results, and hippostcard returned HTTP 403. I did not get around either block.

### Cited Findings
- Trevorton postcards found on the web are a public school, A. C. Fisher's residence (1907), and a 1919 view. None of them shows the breaker. — [oldpostcards.com pa-trevorton](https://www.oldpostcards.com/uspostcards/pa-trevorton.html)
- The colliery record already says a Stevens Coal Co. postcard reports North Franklin destroyed by fire in 1931. I did not find that card on a dealer page in this pass.

### Inferences
- The Stevens Coal Co. "Trevorton breaker" postcard is the most promising postcard lead for North Franklin No. 1.

### Gaps
- CardCow and hippostcard listings could not be read (blocked or empty). eBay was not checked.
- The modern Commons files "Ellangowan Oct 2025 MRD 01–14" were not checked. They are 2025 photos and probably show the Australian Ellangowan, so they are out of scope as historical images.
