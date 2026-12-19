# PA Digital Archives sweep: disasters, memorial, maps, labor

Searched 2026-12-19 on the Pennsylvania State Archives digital collections site, https://oa-psa.libnova.com/ (launched 2026-12-15).

## Headline find: the 1919-1923 gap in the memorial is now fillable

`data/memorial.json` says 1919-1923 "comes from local newspaper reports and is not complete" (it has 16, 13, 5, 4 and 5 names for those years). The state's own anthracite accident register for those years is now online:

- **Pennsylvania State Archives, RG-45 Department of Mines and Mineral Industries, Series 14 (RG-045-B-14), Registers of Mine Accidents for the Anthracite Districts, 1899-1972: Roll 3588, "1918 (Continued)-1924"**, 572 images.
  View: https://oa-psa.libnova.com/view/535569/1918-continued-1924-roll-3588
  - The viewer's "Image N" box goes to a page. IIIF image IDs are `800834 + (N-1)`, e.g. https://oa-psa.libnova.com/iiif/3/800934/full/^1400,/0/default.jpg is image 101.
  - Layout: one two-page spread per image. The register is ordered by year, then by inspection district (each district headed by the inspector's name). In each district-year, the **first page lists fatal accidents** ("Fat." with ditto marks) and the following pages list non-fatal ones ("Non"). Left page: No., date, colliery, operator, name, age. Right page: occupation, nationality, citizenship, married, children, cause.
  - The five districts that cover the map's collieries, and the image number of each fatal page:

| Year | P. C. Fenton (Mahanoy City) | A. B. Lamb (Shenandoah) | William Reid (Centralia/Ashland) | B. J. Evans (Mount Carmel) | P. J. Friel (Shamokin) |
|---|---|---|---|---|---|
| 1919 | 119 | 122 (123 is a refilm of the same page) | 127 | 131 | 133 |
| 1920 | 206 | 209 | 214 | 219 | 222 |
| 1921 | 299 | 304 | 309 | 314 | 318 |
| 1922 | 377 | 381 | 385 | 388 | 391 |
| 1923 | 472 | 477 | 482 | 487 | 491 |

  - Images 496-572 are 1924, which the memorial already covers. Images 7-37 are the rest of 1918.
  - Other rolls in the same series: 530677 (1899-1908, Roll 3586), 532808 (1908-1913 and 1917-1918, Roll 3587), 539655 (1914-1916, Roll 6028), 536687 (1924-1929, Roll 3589), 537505 (1929-1932, Roll 3590), 538058 (1933-1940, Roll 3591), 538964 (1941-1972, Roll 3592). These are probably the registers behind the memorial's existing 1899-1918 and 1924-1972 coverage.

I read all 25 fatal pages from the left-hand page (date, colliery, operator, name, age). **The register is handwritten, so a "?" marks a spelling I could not read with confidence.** Check each name against the image before publishing. I only read the cause column for the 1923 Richards explosion.

## New memorial names (not in memorial.json)

Source key for every row: Pennsylvania State Archives, RG-45 Series 14, Registers of Mine Accidents for the Anthracite Districts, Roll 3588, at https://oa-psa.libnova.com/view/535569/1918-continued-1924-roll-3588. The "Img" column gives the image number. Colliery ids come from `data/collieries.geojson`. Cameron is filed under `glen-burn-colliery`, as the memorial already does.

### 1919

| Date | Name (as written) | Age | Colliery id | Register colliery / operator | Img |
|---|---|---|---|---|---|
| 1919-01-04 | Anthony Kerestes? | 38 | north-mahanoy-colliery | North Mahanoy / P&R C&I Co. | 119 |
| 1919-01-13 | Peter Redinsky? | 38 | tunnel-ridge-colliery | Tunnel Ridge / P&R | 119 |
| 1919-03-29 | Joseph Casarion? | 35 | maple-hill-colliery | Maple Hill / P&R | 119 |
| 1919-04-08 | Norman Parfitt | 26 | tunnel-ridge-colliery | Tunnel Ridge | 119 |
| 1919-05-05 | Joseph Derkevicz? | 36 | maple-hill-colliery | Maple Hill (same day as Ed Elinski = memorial's Edward Zelensky, cage fell) | 119 |
| 1919-05-05 | Martin Krapeck | 51 | maple-hill-colliery | Maple Hill (same accident) | 119 |
| 1919-05-21 | Harry Berger | 37 | tunnel-ridge-colliery | Tunnel Ridge | 119 |
| 1919-05-26 | August Brezinski | 43 | ellangowan-colliery | Ellangowan | 119 |
| 1919-05-26 | Anthony Pozafsky? | 45 | maple-hill-colliery | Maple Hill | 119 |
| 1919-06-16 | Mike Radus? | 47 | maple-hill-colliery | Maple Hill | 119 |
| 1919-06-17 | August Argumas? | 46 | tunnel-ridge-colliery | Tunnel Ridge (row 13). Probably the memorial's Peter Reginus (see corrections below); do not add as a new name without checking | 119 |
| 1919-06-19 | Dominick Suane? | 40 | suffolk-colliery | Suffolk | 119 |
| 1919-06-23 | Jacob Russell | 42 | ellangowan-colliery | Ellangowan | 119 |
| 1919-06-23 | Paul Paltisk? | 50 | tunnel-ridge-colliery | Tunnel Ridge | 119 |
| 1919-07-05 | John Socko | 56 | suffolk-colliery | Suffolk | 119 |
| 1919-07-21 | Joe Repcosky | 23 | maple-hill-colliery | Maple Hill | 119 |
| 1919-07-21 | Joe Galofsky? | 43 | maple-hill-colliery | Maple Hill | 119 |
| 1919-08-18 | John Jonkowsky? | 50 | maple-hill-colliery | Maple Hill | 119 |
| 1919-10-08 | Anthony Klick | 27 | ellangowan-colliery | Ellangowan | 119 |
| 1919-10-30 | Paul Goodlavage | 32 | tunnel-ridge-colliery | Tunnel Ridge | 119 |
| 1919-12-03 | George Snyder | 32 | north-mahanoy-colliery | North Mahanoy | 119 |
| 1919-12-12 | Paul Sonovitus? | 40 | tunnel-ridge-colliery | Tunnel Ridge | 119 |
| 1919-02-01 | Russell Lilweiler? | 18 | weston-colliery | Weston / Locust Mt. Coal Co. | 122 |
| 1919-02-06 | Joe Super | 45 | west-shenandoah-colliery | W. Shenandoah / P&R | 122 |
| 1919-03-05 | Mike Leshnic? | 30 | weston-colliery | Weston | 122 |
| 1919-04-02 | Mike Sandor | 60 | weston-colliery | Weston | 122 |
| 1919-04-05 | Anthony Stitcavage | 35 | weston-colliery | Weston | 122 |
| 1919-04-29 | Stine Yanalitis | 33 | turkey-run-colliery | Turkey Run / Phila. & Reading | 122 |
| 1919-04-29 | Paul Benence? | | weston-colliery | Weston | 122 |
| 1919-04-30 | John Noone | 17? | packer-no-4-colliery | Packer 4 / L.V.C. Co. | 122 |
| 1919-06-02 | John Bogdonavitch | 25 | indian-ridge-colliery | Indian Ridge / Reading | 122 |
| 1919-06-28 | Peter Heinbach | 56 | weston-colliery | Weston | 122 |
| 1919-07-30 | Matt Bernasky | 30 | william-penn-colliery | Wm. Penn / Susquehanna Coll. Co. | 122 |
| 1919-08-09 | John Perrong? | 30 | william-penn-colliery | Wm. Penn | 122 |
| 1919-08-22 | Martin Burns | 16 | weston-colliery | Weston | 122 |
| 1919-08-27 | Victor Coduike? | 34 | indian-ridge-colliery | Indian Ridge | 122 |
| 1919-09-02 | Walter Petroviage? | 30 | kohinoor-colliery | Kohinoor / Reading | 122 |
| 1919-09-04 | Charles Priser | 62 | hammond-colliery | Hammond | 122 |
| 1919-09-09 | John Kelly | 44 | hammond-colliery | Hammond | 122 |
| 1919-09-26 | Walter Ohner? | 20 | girard-mammoth-colliery | Girard Mam. / Girard Mammoth | 122 |
| 1919-09-29 | Wm. Andrewlange? | 25 | turkey-run-colliery | Turkey Run | 122 |
| 1919-10-21 | Anthony Skibar | 43 | west-shenandoah-colliery | W. Shenandoah | 122 |
| 1919-11-04 | Anthony Stringcofsky? | 45 | kohinoor-colliery | Kohinoor | 122 |
| 1919-11-18 | Charles Jessavage | 28 | turkey-run-colliery | Turkey Run / P&R | 122 |
| 1919-11-18 | Peter Saluskie? | 24 | weston-colliery | Weston | 122 |
| 1919-11-28 | Peter Govaditas? | 40 | west-shenandoah-colliery | West Shenandoah | 122 |
| 1919-12-09 | John Odmick | 44 | girard-mammoth-colliery | Girard Mam. | 122 |
| 1919-12-17 | John McGee | 17 | packer-no-2-colliery | Packer #2 / L.V. | 122 |
| 1919-12-17 | Jas. Suskosky? | 46 | turkey-run-colliery | Turkey Run | 122 |
| 1919-03-10 | August Cheplinskie | 50 | gilberton-colliery | Gilberton / P&R | 127 |
| 1919-03-25 | Peter Moran | 35 | locust-spring-colliery | Locust Spring | 127 |
| 1919-04-06 | Jas. Clarke | 38 | lawrence-colliery | Lawrence / Harleigh-Brookwood | 127 |
| 1919-05-05 | Jos. Marzencavage | 46 | locust-gap-colliery | Locust Gap | 127 |
| 1919-06-21 | Alex Mowrey | 70 | locustdale-potts-colliery | Potts | 127 |
| 1919-06-21 | Jos. Schaeffer | 38 | locustdale-potts-colliery | Potts | 127 |
| 1919-07 | David Davis | 20 | lawrence-colliery | Lawrence | 127 |
| 1919-08-01 | Wm. Pendacavage? | 24 | gilberton-colliery | Gilberton | 127 |
| 1919-08-21 | John Sager | 44 | locustdale-potts-colliery | Potts | 127 |
| 1919-09-04? | Joe Sukanavage | 41 | locust-gap-colliery | Locust Gap | 127 |
| 1919-09-19 | Frank Hyak? | 56 | midvalley-colliery | Midvalley | 127 |
| 1919-10-09 | Chas. Sudneck? | 27 | locust-gap-colliery | Locust Gap | 127 |
| 1919-10-09 | Tiney Olshefski | 40 | locust-gap-colliery | Locust Gap | 127 |
| 1919-10-19 | Jacob Betz | 42 | locust-spring-colliery | Locust Spring | 127 |
| 1919-10-21 | Mike Lupchensky | 55 | ? | "Preston Run"? / P&R (not identified) | 127 |
| 1919-10-24 | Thomas Irvin | 17 | east-bear-ridge-colliery | East Bear Ridge / E.B.R. Coll. Co. | 127 |
| 1919-11-10 | Lewis Newada? | 25 | lawrence-colliery | Lawrence | 127 |
| 1919-11-28 | Mike Kowalitis | 28 | midvalley-colliery | Midvalley | 127 |
| 1919-12-18 | John Krill | 36 | lawrence-colliery | Lawrence | 127 |
| 1919-01-03 | Wm. Dubliski? | 26 | pennsylvania-colliery | Pennsylvania / Susquehanna Coal Co. | 131 |
| 1919-01-27 | Ambrose Mailo? | 50 | scott-colliery | Scott | 131 |
| 1919-01-29 | Dan Meary? | 16 | reliance-colliery | Reliance / P&R | 131 |
| 1919-01-25 | John Cwiekofski? | 44 | alaska-colliery | Alaska | 131 |
| 1919-02-26 | Joe Maddi? | 46 | richards-colliery | Richards | 131 |
| 1919-02-26 | Martin Sheraski | 46 | richards-colliery | Richards | 131 |
| 1919-03-05 | John Paulnock | 18 | hickory-ridge-colliery | Hickory Ridge | 131 |
| 1919-03-20 | Thomas Mollitus? | 44 | pennsylvania-colliery | Pennsylvania | 131 |
| 1919-03-20 | James Furrey | 19 | natalie-colliery | Natalie / Colonial C. Co. | 131 |
| 1919-05-27 | John Coolic? | 47 | pennsylvania-colliery | Pennsylvania | 131 |
| 1919-08-01 | Stev. Sincarich | 39 | pennsylvania-colliery | Pennsylvania | 131 |
| 1919-08-01 | Mike Bernarchick | 42 | pennsylvania-colliery | Pennsylvania | 131 |
| 1919-10-20 | John Gradosci? | 53 | pennsylvania-colliery | Pennsylvania | 131 |
| 1919-10-24 | John Butchick | 54 | richards-colliery | Richards | 131 |
| 1919-12-05 | Andrew Bernoskie | 43 | scott-colliery | Scott | 131 |
| 1919-12-24 | Joseph Juncavage | 26 | richards-colliery | Richards No. 2 | 131 |
| 1919-12-30 | Paul Suctor? | 49 | reliance-colliery | Reliance | 131 |
| 1919-01-08 | Moses Zimmerman | 55 | bear-valley-colliery | Bear Valley / P&R | 133 |
| 1919-02-01 | (F.?) Boyd | 18 | henry-clay-colliery | Henry Clay | 133 |
| 1919-04-08 | George Tobias | 45 | bear-valley-colliery | Bear Valley | 133 |
| 1919-04-30 | Peter Zwallick | 40 | bear-valley-colliery | Bear Valley | 133 |
| 1919-05-28 | Donald Kuhns | 18 | buck-ridge-colliery | Buck Ridge / Buck Ridge Coal Mining Co. | 133 |
| 1919-06-09 | Henry Heim | 72 | burnside-colliery | Burnside | 133 |
| 1919-06-10 | Victor Augustine | 36 | henry-clay-colliery | Henry Clay | 133 |
| 1919-06-20 | Frank Spasher? | 30 | bear-valley-colliery | Bear Valley | 133 |
| 1919-06-26 | John Ferrent? | 42 | sterling-colliery | Sterling | 133 |
| 1919-06-26 | Foster Zieders | 46 | north-franklin-1-colliery? | North Franklin | 133 |
| 1919-07-18 | Peter McGinn | 58 | sterling-colliery | Sterling | 133 |
| 1919-07-21 | Robert Suchinski | 40 | north-franklin-1-colliery? | North Franklin | 133 |
| 1919-10-02 | Stiney Bugimski? | 49 | henry-clay-colliery | Henry Clay | 133 |
| 1919-10-11 | Frank Dormer? | 42 | glen-burn-colliery | Cameron / Susquehanna Collieries | 133 |
| 1919-10-21 | Henry Wagner | 41 | burnside-colliery | Burnside | 133 |
| 1919-11-22 | Freeman Kaseman? | 33 | luke-fidler-colliery | Luke Fidler | 133 |

### 1920

| Date | Name | Age | Colliery id | Register colliery / operator | Img |
|---|---|---|---|---|---|
| 1920-01-13 | Jos. Stancofskie? | 34 | suffolk-colliery | Suffolk / P&R | 206 |
| 1920-02-24 | Paul Washacofskie? | 37 | maple-hill-colliery | Maple Hill | 206 |
| 1920-02-25 | John Luckashunas | 58 | maple-hill-colliery | Maple Hill | 206 |
| 1920-02-25 | Adam Wasko | 28 | maple-hill-colliery | Maple Hill | 206 |
| 1920-04-20 | Thos. Billenski | 56 | suffolk-colliery | Suffolk | 206 |
| 1920-06-07 | Joseph Fobley | 38 | north-mahanoy-colliery? | "Mahanoy" / P&R | 206 |
| 1920-06-11 | Frank Stashis | 26 | st-nicholas-breaker | St. Nicholas | 206 |
| 1920-06-28 | Anth. Samavitch | 44 | suffolk-colliery | Suffolk | 206 |
| 1920-07-20 | Jacob Luscavage | 29 | maple-hill-colliery | Maple Hill | 206 |
| 1920-08-28 | James Solowskie | 21 | ellangowan-colliery | Ellangowan | 206 |
| 1920-10-28 | John Gedolick | 33 | maple-hill-colliery | Maple Hill | 206 |
| 1920-11-18 | Jno. Shilcavage | 65 | ellangowan-colliery | Ellangowan | 206 |
| 1920-11-18 | Herman Witner? | 20 | mahanoy-city-colliery | Mahanoy City | 206 |
| 1920-11-20 | Dan. Bias | 55 | mahanoy-city-colliery | Mahanoy City | 206 |
| 1920-11-23 | Mike Dubditus? | 46 | maple-hill-colliery | Maple Hill | 206 |
| 1920-03-09 | Pete Stencofskie | 23 | indian-ridge-colliery | Indian Ridge / P&R | 209 |
| 1920-03-18 | Victor Scrupchinskie | 38 | west-shenandoah-colliery | West Shenandoah | 209 |
| 1920-04-09 | John Vitkus | 30 | turkey-run-colliery | Turkey Run | 209 |
| 1920-05-11 | Joe Savitskie | 51 | packer-no-2-colliery | Packer No. 2 / L.V. | 209 |
| 1920-05-20 | Walter Witcofsky | 44 | weston-colliery | Weston / Locust Mountain C. Co. | 209 |
| 1920-08-10 | Joseph Scully | 34 | kehley-run-colliery | Kehley's Run / Thomas Coll. Co. | 209 |
| 1920-08-13 | John Chernitski | 46 | west-shenandoah-colliery | West Shenandoah | 209 |
| 1920-08-30 | Louis Ross | 27 | weston-colliery | Weston | 209 |
| 1920-10-02 | Adam Sherzesky | 47 | weston-colliery | Weston | 209 |
| 1920-10-12 | Mike Gemitskie | 28 | shenandoah-city-colliery | Shenandoah City | 209 |
| 1920-12-16 | Joe Custonnie? | 39 | west-shenandoah-colliery | West Shenandoah | 209 |
| 1920-12-17 | Charles Lewis | 51 | kehley-run-colliery | Kehley Run | 209 |
| 1920-12-23 | Jno. Gumshaskie | 48 | turkey-run-colliery | Turkey Run | 209 |
| 1920-01-13 | John Crowley? | 17 | bancroft-pioneer-colliery | Bancroft / P&R | 214 |
| 1920-02-14 | Wally Russian? | 18 | locust-gap-colliery | Locust Gap | 214 |
| 1920-03-09 | Harry Speidle | 35 | east-bear-ridge-colliery | E. Bear Ridge | 214 |
| 1920-03-12 | Sam Whitmer | 56 | locust-spring-colliery | Locust Spring | 214 |
| 1920-03-31 | Wm. Doroth | 35 | bast-colliery | Bast | 214 |
| 1920-04-03 | James Clews? | 41 | continental-colliery | "Continental Bank" / Rhoads Contr. Co. (culm bank) | 214 |
| 1920-04-07 | George Brussington | 26 | midvalley-colliery | Midvalley No. 1 | 214 |
| 1920-04-28 | Joseph Guiness? | 45 | bast-colliery | "Preston Drift (for Bast)" | 214 |
| 1920-05-11 | Wm. Rice | 38 | east-bear-ridge-colliery | E. Bear Ridge | 214 |
| 1920-06-15 | Simon Colishion? | 35 | bast-colliery | Bast | 214 |
| 1920-06-15 | Alex Sebko | 35 | bast-colliery | Bast | 214 |
| 1920-07-15 | Arthur Birmingham | 18 | draper-colliery | Draper | 214 |
| 1920-08-04 | John Grady | 37 | bast-colliery | Bast | 214 |
| 1920-08-18 | Fred Slawitter? | 33 | sayre-colliery | Sayre (Morris Ridge) / L.V. | 214 |
| 1920-08-19 | Staney Siershack? | 42 | sayre-colliery | Sayre | 214 |
| 1920-08-21 | John Jackofski | 39 | sayre-colliery | Sayre | 214 |
| 1920-08-26 | Anth. Gillis | 36 | bast-colliery | Bast | 214 |
| 1920-08-31 | Adam Leckinsky? | 27 | boston-run-colliery | Boston Run | 214 |
| 1920-12-01 | Walter Smith | 22 | boston-run-colliery | Boston Run | 214 |
| 1920-12-27 | Calvin Weikle | 19 | locust-spring-colliery | Locust Spring | 214 |
| 1920-01-01 | Wm. J. Moon | 63 | pennsylvania-colliery | "Penna. New Shaft" / Walter Fitch, shaft contractor | 219 |
| 1920-01-05 | Andrew Clutko? | 39 | alaska-colliery | Alaska / P&R | 219 |
| 1920-03-03 | Peter Dovak? | 40 | greenough-colliery | Greenough / Greenough Red Ash Coal Co. | 219 |
| 1920-03-30 | Frank Lucas | 30 | scott-colliery | Scott | 219 |
| 1920-04-13 | Anthony Sachovitz? | 18 | scott-colliery | Scott | 219 |
| 1920-04-17 | (Gardner?) Troutman | 21 | enterprise-colliery | Enterprise / Enterprise Coal Co. | 219 |
| 1920-05-06 | Peter Gillan? | 33 | alaska-colliery | Alaska | 219 |
| 1920-06-01 | Eli Corak? | 28 | pennsylvania-colliery | "Penna. Shaft" | 219 |
| 1920-07-27 | Anthony Kalatskie | 40 | scott-colliery | Scott | 219 |
| 1920-08-02 | James Haggerty | 39 | pennsylvania-colliery | Pennsylvania | 219 |
| 1920-08-12 | Leo Hall | 21 | alaska-colliery | Alaska | 219 |
| 1920-11-08 | John Semock | 36 | natalie-colliery | Natalie / Colonial Coll. Co. | 219 |
| 1920-12-07 | Andrew Hester | 33 | richards-colliery | Richards | 219 |
| 1920-12-09 | John Bucko | 55 | pennsylvania-colliery | Pennsylvania | 219 |
| 1920-12-11 | Anthony Drogallis? | 50 | pennsylvania-colliery | Pennsylvania | 219 |
| 1920-12-14 | John Petro | 17 | natalie-colliery | Natalie | 219 |
| 1920-01-26 | Wm. Brighain? | 62 | glen-burn-colliery | Cameron | 222 |
| 1920-02-21 | (Carlos?) Klinger | 20 | north-franklin-1-colliery? | North Franklin | 222 |
| 1920-02-03 | John Tomcavage | 47 | henry-clay-colliery | Henry Clay | 222 |
| 1920-02-27 | Joseph Hodings? | 46 | big-mountain-colliery | Big Mountain | 222 |
| 1920-02-20 | Fred Klinger | 18 | glen-burn-colliery | Cameron | 222 |
| 1920-04-15 | Dom. Giskowski? | 36 | north-franklin-1-colliery? | North Franklin | 222 |
| 1920-04-21 | Wallie Lukaskie | 34 | buck-ridge-colliery | Buck Ridge | 222 |
| 1920-04-21 | Joseph Volitski? | 46 | henry-clay-colliery | Henry Clay | 222 |
| 1920-07-10 | John Puskka? | 37 | henry-clay-colliery | Henry Clay | 222 |
| 1920-07-12 | Lester Nye | 26 | north-franklin-1-colliery? | North Franklin | 222 |
| 1920-10-21 | Bert Badman | 32 | buck-ridge-colliery | Buck Ridge | 222 |
| 1920-10-21 | Wm. Evans | 22 | buck-ridge-colliery | Buck Ridge | 222 |
| 1920-10-23 | David Wolfgang | 24 | burnside-colliery | Burnside | 222 |

### 1921

| Date | Name | Age | Colliery id | Register colliery / operator | Img |
|---|---|---|---|---|---|
| 1921-01-06 | John Noonan | 33 | ellangowan-colliery | Ellangowan | 299 |
| 1921-01-12 | Anthony Komarowsky | 37 | maple-hill-colliery | Maple Hill | 299 |
| 1921-01-24 | Anthony Mucalavage? | 40 | north-mahanoy-colliery | North Mahanoy | 299 |
| 1921-02-03 | Wm. Salter | 36 | mahanoy-city-colliery | Mahanoy City | 299 |
| 1921-02-09 | Charles Engle | 50 | maple-hill-colliery | Maple Hill | 299 |
| 1921-03-07 | Christ Schlemer | 48 | maple-hill-colliery | Maple Hill | 299 |
| 1921-02-21 | John Kovitsky | 33 | maple-hill-colliery | Maple Hill | 299 |
| 1921-04-05 | John Kovalitsky | 44 | maple-hill-colliery | Maple Hill | 299 |
| 1921-04-09 | Mike Rupaj? | 18 | north-mahanoy-colliery | North Mahanoy | 299 |
| 1921-06-14 | Oliver Bainbridge | 20 | mahanoy-city-colliery | Mahanoy City | 299 |
| 1921-06-15 | Paul Sandanavage | 30 | north-mahanoy-colliery | North Mahanoy | 299 |
| 1921-06-21 | John Becofski | 38 | knickerbocker-colliery | Knickerbocker | 299 |
| 1921-06-22 | George Bender | 21 | knickerbocker-colliery | Knickerbocker (same day as memorial's William Kollnoky) | 299 |
| 1921-07-26 | Peter Beronis | 20 | tunnel-ridge-colliery | Tunnel Ridge | 299 |
| 1921-09-20 | Joe Zytak? | 34 | north-mahanoy-colliery | North Mahanoy | 299 |
| 1921-09-27 | Enoch Butmalis? | 55 | suffolk-colliery | Suffolk | 299 |
| 1921-10-19 | Daniel Burke | 59 | maple-hill-colliery | Maple Hill | 299 |
| 1921-10-19 | Matt Wasko | 28 | maple-hill-colliery | Maple Hill | 299 |
| 1921-11-22 | Pat Lawler? | 53 | north-mahanoy-colliery | North Mahanoy | 299 |
| 1921-12-01 | Anthony Bubins? | 30 | knickerbocker-colliery | Knickerbocker | 299 |
| 1921-12-10 | John Fauter? | 43 | maple-hill-colliery | Maple Hill | 299 |
| 1921-12-28 | Wassel Kovitsky | 27 | ellangowan-colliery | Ellangowan | 299 |
| 1921-01-06 | James Chazin? | 25 | packer-no-4-colliery | Packer No. 4 | 304 |
| 1921-01-07 | Mike Politicko | 30 | turkey-run-colliery | Turkey Run | 304 |
| 1921-01-26 | Peter Townick? | 34 | shenandoah-city-colliery | Shenandoah City | 304 |
| 1921-02-10 | Stiney Shuck | 42 | turkey-run-colliery | Turkey Run | 304 |
| 1921-03-10 | Charles Sovulis? | 38 | shenandoah-city-colliery | Shenandoah City | 304 |
| 1921-03-31 | John Horovitz | 32 | turkey-run-colliery | Turkey Run | 304 |
| 1921-04-07 | Ant. Gatskie | 49 | indian-ridge-colliery | Indian Ridge | 304 |
| 1921-04-09 | Ant. Musalavage | 42 | kehley-run-colliery | Kehley Run | 304 |
| 1921-04-27 | Joe Mike | 25 | shenandoah-city-colliery | Shen. City | 304 |
| 1921-05-25 | Saml. Ludenberg? | 69 | hammond-colliery | Hammond | 304 |
| 1921-07-05 | Enoch Litwinskie | 58 | shenandoah-city-colliery | Shenandoah City | 304 |
| 1921-08-03 | Matt Musalavage | 31 | weston-colliery | Weston | 304 |
| 1921-08-22 | Frank Shinkus | 40 | hammond-colliery | Hammond | 304 |
| 1921-08-26 | Alec Politicko | 55 | weston-colliery | Weston | 304 |
| 1921-09-21 | Edward Delowery? | 25 | kehley-run-colliery | Kehley Run | 304 |
| 1921-10-07 | Julius Myefski? | 44 | weston-colliery | Weston | 304 |
| 1921-10-21 | John Stroney? | 26 | shenandoah-city-colliery | Shenandoah City | 304 |
| 1921-11-29 | John Olcoskie? | 40 | indian-ridge-colliery | Indian Ridge | 304 |
| 1921-01-08 | Thos. Devanney | 40 | bast-colliery | Bast | 309 |
| 1921-01-26 | Geo. Weikle? | 29 | locust-gap-colliery | Locust Gap | 309 |
| 1921-01-27 | Charles Reber | 71 | east-bear-ridge-colliery | East Bear Ridge | 309 |
| 1921-02-07 | George Bishock | 32 | lawrence-colliery | Lawrence | 309 |
| 1921-02-22 | Terrance Kennedy | 37 | boston-run-colliery | Boston Run | 309 |
| 1921-03-07 | Frank Gollinskie | 29 | midvalley-colliery | Midvalley (same day as memorial's Walley Gatslawski) | 309 |
| 1921-03-24 | Joseph Smith | 33 | sayre-colliery | Sayre | 309 |
| 1921-05-17 | John George | 50 | locust-spring-colliery | Locust Spring | 309 |
| 1921-06-18 | Wm. Heull? | 39 | boston-run-colliery | Boston Run | 309 |
| 1921-07-11 | John Jeffries | 50 | bast-colliery | Bast | 309 |
| 1921-09-10 | Adam Novitskie | 64 | locust-spring-colliery | Locust Spring | 309 |
| 1921-09-21 | Stanley Zelinskie | 30 | locust-spring-colliery | Locust Spring ("see note") | 309 |
| 1921-10-27 | John Wilson | 34 | locustdale-potts-colliery | Potts | 309 |
| 1921-11-16 | Wm. Gurton? | 37 | locustdale-potts-colliery | Potts | 309 |
| 1921-11-29 | Wally Sharpon? | 24 | locust-spring-colliery | Locust Spring | 309 |
| 1921-12-03 | James Stride | 32 | draper-colliery | Draper | 309 |
| 1921-04-27 | Frank Kline | 50 | enterprise-colliery | Enterprise | 314 |
| 1921-05-02 | Thomas Henry? | 38 | richards-colliery | Richards | 314 |
| 1921-05-02 | Earl Snyder | 21 | richards-colliery | Richards | 314 |
| 1921-05-23 | Richard McHale | 23 | pennsylvania-colliery | Pennsylvania | 314 |
| 1921-06-07 | Mich. Shalata | 29 | alaska-colliery | Alaska | 314 |
| 1921-06-20 | John Kline | 46 | reliance-colliery | Reliance | 314 |
| 1921-07-02 | Stanley Alexie? | 23 | enterprise-colliery | Enterprise | 314 |
| 1921-07-13 | Michael Bolena? | 30 | natalie-colliery | Natalie | 314 |
| 1921-07-08 | Frank Kolovich | 55 | scott-colliery | Scott | 314 |
| 1921-07-19 | Joseph Snyder | 22 | reliance-colliery | Reliance | 314 |
| 1921-07-29 | Frank Roada? | 27 | reliance-colliery | Reliance | 314 |
| 1921-09-06 | Charles Selock? | 18 | scott-colliery | Scott | 314 |
| 1921-09-17 | Thomas Mridza? | 34 | natalie-colliery | Natalie | 314 |
| 1921-09-26 | Daniel Thomas | 18 | scott-colliery | Scott | 314 |
| 1921-10-05 | Andrew Jush Jr.? | 34 | richards-colliery | Richards | 314 |
| 1921-10-05 | Elmer Matto? | 28 | richards-colliery | Richards | 314 |
| 1921-10-26 | Patrick Nolan | 35 | scott-colliery | Scott | 314 |
| 1921-11-23 | George Hosinski? | 56 | scott-colliery | Scott | 314 |
| 1921-12-24 | Jno. Coloski | 27 | greenough-colliery | Greenough (the memorial notes John Coluski as "badly hurt"; the register lists him as fatal) | 314 |
| 1921-01-26 | Frank Jaraginskie? | 30 | buck-ridge-colliery | Buck Ridge | 318 |
| 1921-01-28 | Daniel Smeltz | 54 | bear-valley-colliery | Bear Valley | 318 |
| 1921-04-06 | Wally Sobic? | 38 | bear-valley-colliery | Bear Valley | 318 |
| 1921-04-27 | John Kuhns | 54 | buck-ridge-colliery | Buck Ridge | 318 |
| 1921-07-13 | Rufus Van Horn | 43 | buck-ridge-colliery | Buck Ridge | 318 |
| 1921-07-22 | Fred Swinehart | 37 | north-franklin-1-colliery? | North Franklin | 318 |
| 1921-07-22 | Frank Smith Jr. | 29 | north-franklin-1-colliery? | North Franklin | 318 |
| 1921-07-26 | Joe Jockshefski? | 39 | hickory-swamp-colliery | Hickory Swamp | 318 |
| 1921-09-03 | John Jemmick? | 31 | sterling-colliery | Sterling | 318 |
| 1921-10-27 | John Waloskie | 37 | north-franklin-1-colliery? | North Franklin | 318 |
| 1921-11-04 | Joseph Effinger | 54 | north-franklin-1-colliery? | North Franklin | 318 |
| 1921-11-02 | John Angeraskie? | 35 | glen-burn-colliery | Cameron | 318 |
| 1921-11-02 | Wally Dolombetskie? | 47 | glen-burn-colliery | Cameron | 318 |
| 1921-11-02 | Anth. Regelavage? | 23 | glen-burn-colliery | Cameron | 318 |

### 1922 (no fatal entries April-August: the 1922 strike)

| Date | Name | Age | Colliery id | Register colliery / operator | Img |
|---|---|---|---|---|---|
| 1922-03-19 | Martin McGeever | 34 | knickerbocker-colliery | Knickerbocker | 377 |
| 1922-09-18 | Stephen Rabeck? | 52 | ellangowan-colliery | Ellangowan | 377 |
| 1922-09-28 | Thomas Jones | 40 | tunnel-ridge-colliery | Tunnel Ridge | 377 |
| 1922-10-20 | Joseph Whalen | 42 | maple-hill-colliery | Maple Hill | 377 |
| 1922-11-02 | Steven Brinkosh? | 31 | st-nicholas-breaker | St. Nicholas | 377 |
| 1922-11-07 | Harry Dilchus? | 25 | mahanoy-city-colliery | Mahanoy City | 377 |
| 1922-11-29 | Enoch Dubusky? | 55 | boston-run-colliery | Boston Run | 377 |
| 1922-11-29 | Samuel Elko | 37 | north-mahanoy-colliery | North Mahanoy | 377 |
| 1922-12-05 | Thos. Ziegler? | 41 | suffolk-colliery? | "St. Nicholas Suffolk" | 377 |
| 1922-12-20 | Albert Terutha? | 18 | mahanoy-city-colliery | Mahanoy City | 377 |
| 1922-01-16 | Joe Cosmer | 66 | turkey-run-colliery | Turkey Run | 381 |
| 1922-01-05 | Walter Pacosky | 27 | weston-colliery | Weston | 381 |
| 1922-01-17 | Andrew Kennedy | 62 | shenandoah-city-colliery | Shenandoah City | 381 |
| 1922-02-09 | Lewis Pirkowski? | 30 | turkey-run-colliery | Turkey Run | 381 |
| 1922-03-22 | And. Shimacuskie? | 30 | west-shenandoah-colliery | West Shenandoah | 381 |
| 1922-09-26 | Joseph Walakievicz | 44 | weston-colliery | Weston | 381 |
| 1922-09-30 | Alex Shodus | 25 | weston-colliery | Weston | 381 |
| 1922-10-27 | Dominico Benny | 22 | weston-colliery | Weston | 381 |
| 1922-11-14 | Wasil Noval? | 35 | turkey-run-colliery | Turkey Run | 381 |
| 1922-01-14 | Wally Andreski | 45 | locust-gap-colliery | Locust Gap (struck from Reid's list, re-entered under Evans) | 385/388 |
| 1922-02-02 | Andrew Huskie? | 23 | draper-colliery | Draper | 385 |
| 1922-02-10 | John Venslunas? | 18 | draper-colliery | Draper (may be the memorial's William Wasseunas, 1922, Draper, age 16: check) | 385 |
| 1922-03-22 | Henry Kaufman | 41 | lawrence-colliery | Lawrence | 385 |
| 1922-11-27 | Peter Menutskie? | 19 | centralia-colliery | Centralia / L.V. | 385 |
| 1922-12-20 | Walter White | 35 | bancroft-pioneer-colliery | Bancroft | 385 |
| 1922-12-28 | John Burke | 16 | sayre-colliery | Sayre | 385 |
| 1922-02-21 | Herbert Kreisher | 40 | scott-colliery | Scott | 388 |
| 1922-03-02 | Carl Mutter | 24 | locust-spring-colliery | Locust Spring (Reid wrote "Locust Gap") | 388 |
| 1922-03-02 | Robert Mutter | 46 | locust-spring-colliery | Locust Spring | 388 |
| 1922-03-15 | John Novitskie | 22 | pennsylvania-colliery | Pennsylvania | 388 |
| 1922-09-12 | Enoch Saleskie? | 21 | scott-colliery | Scott | 388 |
| 1922-09-16 | Sylvester Gridcavage? | 47 | reliance-colliery | Reliance | 388 |
| 1922-10-18 | John Moleski? | 47 | alaska-colliery | Alaska | 388 |
| 1922-12-21 | George Horwath | 25 | natalie-colliery | Natalie | 388 |
| 1922-01-16 | Harry J. Snyder | 33 | glen-burn-colliery | Cameron | 391 |
| 1922-02-28 | William Schroyer | 27 | glen-burn-colliery | Cameron | 391 |
| 1922-03-15 | Harold Swinehart | 17 | north-franklin-1-colliery? | North Franklin | 391 |
| 1922-12-09 | Martin Youscavage | 50 | enterprise-colliery | Enterprise | 391 |

### 1923

| Date | Name | Age | Colliery id | Register colliery / operator | Img |
|---|---|---|---|---|---|
| 1923-01-25 | Abe Jones | 50 | north-mahanoy-colliery | North Mahanoy | 472 |
| 1923-02-17 | Dom. Pedrina (Pedrianna) | 43 | north-mahanoy-colliery | North Mahanoy | 472 |
| 1923-03-12 | James Sponce? | 38 | mahanoy-city-colliery | Mahanoy City | 472 |
| 1923-05-12 | Joseph Green | 19 | tunnel-ridge-colliery | Tunnel Ridge | 472 |
| 1923-10-18 | George Keating | 26 | boston-run-colliery | Boston Run | 472 |
| 1923-10-26 | Anthony Kravban? | 27 | north-mahanoy-colliery | North Mahanoy | 472 |
| 1923-10-31 | John Lazano? | 24 | north-mahanoy-colliery | North Mahanoy | 472 |
| 1923-11-21 | James Perkofsky | 43 | north-mahanoy-colliery | North Mahanoy | 472 |
| 1923-12-23 | James Stride | 57 | tunnel-ridge-colliery | Tunnel Ridge | 472 |
| 1923-12-28 | Peter Ewasko | 65 | maple-hill-colliery | Maple Hill (marked X, "see note") | 472 |
| 1923-01-05 | Andrew Butcavage | 29 | shenandoah-city-colliery | Shenandoah City | 477 |
| 1923-01-29 | Charles Romaka? | 16 | packer-no-4-colliery | Packer No. 4 | 477 |
| 1923-02-05 | Lester Lafet? | 17 | shenandoah-city-colliery | Shenandoah City | 477 |
| 1923-02-06 | John Cranage? | 45 | hammond-colliery | Hammond | 477 |
| 1923-02-06 | John Boylan | 38 | hammond-colliery | Hammond | 477 |
| 1923-02-12 | John Minnich | 28 | kehley-run-colliery | Kehley Run | 477 |
| 1923-02-21 | Peter Seidel | 27 | weston-colliery | Weston | 477 |
| 1923-02-27 | Francis Reichart | 23 | weston-colliery | Weston | 477 |
| 1923-03-20 | Angelo Loppy? | 22 | plank-ridge-colliery | Plank Ridge Wash. / P&R | 477 |
| 1923-05-19 | Emil Shelly | 47 | turkey-run-colliery | Turkey Run | 477 |
| 1923-05-25 | John Nishwetskie? | 36 | packer-no-2-colliery | Packer No. 2 | 477 |
| 1923-06-09 | Dominick Millea | 27 | hammond-colliery | Hammond | 477 |
| 1923-06-09 | Paul Vei? | 35 | hammond-colliery | Hammond | 477 |
| 1923-06-20 | Earl Brown | 35 | packer-no-4-colliery | Packer No. 4 | 477 |
| 1923-07-07 | Louie Deguenlinen? | 30 | weston-colliery | Weston | 477 |
| 1923-07-30 | William Uralie? | 48 | weston-colliery | Weston | 477 |
| 1923-08-04 | Taffel Sadusky | 52 | shenandoah-city-colliery | Shenandoah City | 477 |
| 1923-10-08 | Stiney Sabulskie | 40 | packer-no-2-colliery | Packer No. 2 | 477 |
| 1923-12-19 | William Walker | 25 | kehley-run-colliery | Kehley Run | 477 |
| 1923-01-02 | Harry Berge? | 23 | continental-colliery | Continental Wash. / L.V. | 482 |
| 1923-01-23 | Patrick Brennan | 41 | east-bear-ridge-colliery | East Bear Ridge | 482 |
| 1923-01-30 | Harry Kost? | 27 | lawrence-colliery | Lawrence | 482 |
| 1923-02-08 | Giovanni Ciccanese | 25 | lawrence-colliery | Lawrence | 482 |
| 1923-02-14 | John Medzow? | 57 | bancroft-pioneer-colliery | Bancroft | 482 |
| 1923-03-13 | Austin Heubler? | 34 | bancroft-pioneer-colliery | Bancroft | 482 |
| 1923-04-30 | George Klussman | 32 | locustdale-potts-colliery | Potts | 482 |
| 1923-05-24 | Gus Cutsavage | 37 | girard-colliery | Girard / Hazle Brook Coal Co. | 482 |
| 1923-05-28 | Benjamin Glavis | 31 | draper-colliery | Draper | 482 |
| 1923-06-01 | Anthony Kulikskie | 20 | girard-colliery | Girard | 482 |
| 1923-06-05 | John Krull | 45 | girard-colliery | Girard | 482 |
| 1923-06-15 | Arthur Carmitchell | 35 | centralia-colliery | Centralia | 482 |
| 1923-07-06 | George Kalbach | 18 | lawrence-colliery | Lawrence | 482 |
| 1923-07-16 | John Vieneski? | 47 | sayre-colliery | Sayre | 482 |
| 1923-07-31 | John Zepka | 29 | sayre-colliery | Sayre | 482 |
| 1923-08-06 | Albert Vershinski | 17 | sayre-colliery | Sayre | 482 |
| 1923-08-06 | Steve Chaffin | 46 | draper-colliery | Draper | 482 |
| 1923-08-09 | Andrew Marlon | 52 | gilberton-colliery | Gilberton | 482 |
| 1923-08-25 | John Conroy | 61 | centralia-colliery | Centralia | 482 |
| 1923-10-25 | Thos. McAtee | 39 | lawrence-colliery | Lawrence | 482 |
| 1923-12-12 | John Raibeck | 44 | lawrence-colliery | Lawrence | 482 |
| 1923-12-12 | William Dillman | 42 | lawrence-colliery | Lawrence | 482 |
| 1923-12-19 | Cody? Dunleavy | 53 | sayre-colliery | Sayre | 482 |
| 1923-12-15 | William Honacher | 32 | locust-spring-colliery | Locust Spring (listed by both Reid and Evans) | 482/487 |
| 1923-01-17 | Frank Washoskie | 25 | alaska-colliery | Alaska | 487 |
| 1923-02-12 | Stiney Moleskie | 28 | scott-colliery | Scott | 487 |
| 1923-03-12 | William Kinsel | 26 | pennsylvania-colliery | Pennsylvania | 487 |
| 1923-04-06 | Milt. Wolfgang | 60 | locust-spring-colliery | Locust Spring | 487 |
| 1923-04-23 | Angelo Amorosa | 33 | locust-spring-colliery | Locust Spring | 487 |
| 1923-04-23 | Mike Mawerssalo? | 42 | locust-spring-colliery | Locust Spring | 487 |
| 1923-05-12 | Basile Gantrella? | 23 | pennsylvania-colliery | Pennsylvania | 487 |
| 1923-05-17 | Joe Rogers | 48 | alaska-colliery | Alaska | 487 |
| 1923-06-04 | Joe Corteline? | 37 | richards-colliery | Richards | 487 |
| 1923-06-26 | Richard Harner | 25 | richards-colliery | Richards, gas explosion (see disasters) | 487 |
| 1923-06-26 | William Wesloskie | 35 | richards-colliery | Richards, gas explosion | 487 |
| 1923-06-26 | Patrick Logan | 30 | richards-colliery | Richards, gas explosion | 487 |
| 1923-06-26 | Alex Sharako | 25 | richards-colliery | Richards, gas explosion | 487 |
| 1923-06-26 | George Oswald | 33 | richards-colliery | Richards, gas explosion | 487 |
| 1923-10-18 | Charles Sheriff | 20 | locust-spring-colliery | Locust Spring | 487 |
| 1923-11-30 | John Handerahan | 23 | pennsylvania-colliery | Pennsylvania | 487 |
| 1923-01-23 | Mike Telfango? | 44 | sterling-colliery | Sterling | 491 |
| 1923-02-17 | Joseph Bolsavage | 25 | enterprise-colliery | Enterprise | 491 |
| 1923-02-27 | John Konis | 31 | buck-ridge-colliery | Buck Ridge | 491 |
| 1923-06-18 | George Boyd | 35 | henry-clay-colliery | Henry Clay | 491 |
| 1923-07-17 | Wm. H. Treasler? | 55 | buck-ridge-colliery | Buck Ridge | 491 |
| 1923-08-14 | Joseph Nedinskie | 66 | north-franklin-1-colliery? | North Franklin | 491 |
| 1923-08-16 | George Krah | 37 | sterling-colliery | Sterling | 491 |
| 1923-08-20 | Frank Jacavage | 23 | glen-burn-colliery | Cameron | 491 |
| 1923-08-24 | Anthony Benbich | 29 | glen-burn-colliery | Cameron | 491 |
| 1923-09-28 | Mike Kolatie | 41 | buck-ridge-colliery | Buck Ridge | 491 |
| 1923-09-29 | Max Schaal | 58 | enterprise-colliery | Enterprise | 491 |
| 1923-10-04 | Charles E. Steff | 37 | henry-clay-colliery | Henry Clay | 491 |
| 1923-10-10 | Percy Williard | 21 | north-franklin-1-colliery? | North Franklin | 491 |
| 1923-11-08 | John Janaskie | 36 | enterprise-colliery | Enterprise | 491 |
| 1923-12-10 | Anthony Kovelkoskie | 49 | burnside-colliery | Burnside | 491 |

### Collieries that need a mapping decision (fatal entries not added above)

- **LV "Park" workings, Mahanoy City** (not on the map; the register sometimes calls them "Primrose (Park)", "Park (Primrose Section)" or "Primrose Slope (Park)"). These may be the Lehigh Valley's slope on the Primrose tract and so belong to `primrose-colliery`. Check before assigning.
  - 1919: Paul Smith (04-02, Park, age 33); Joe Kiskuski? (08-22, Park Place, 38); Joe Peckaitis (08-30, Park, 26); Anthony Sarras? (12-16, Park, 44).
  - 1920: Toney Fortz? (04-13, "Primrose Park", 31); Vlady Pilochock (05-12, Park, 35); Leon Anderson (06-08, Park No. 4, 28); Peter Dunsavage (11-10, Primrose/Park, 36); Edward Aishman (11-12, St. Nicholas struck, Park written in, LV, 20); Joseph Shinton (12-17, Springdale Wash., 38); Joseph Rushor (12-19, Springdale Wash., 18).
  - 1921: Anth. Basthavage? (01-17, Park Primrose, 43); Charles Drulis (03-16, Park, 22); Howard Defrehn (05-31, Park, 24); Joseph Poscavage (06-13, Park, 19); Frank Tomerlavage? (11-09, Park, 40).
  - 1922: William Thomas (01-13, Primrose (Park), 60); Frank Kostarsky? (01-31, Park, 18); John Demko (10-02, Primrose Slope (Park), 30); Frank Romitsky? (11-03, Park Primrose, 30).
  - 1923: Enoch Sprukes? (06-14), Leon Kline (07-03), Anthony Motchulis (07-03), Anthony Dunkas (10-10), all "Park (Primrose)"; John Koslick (12-29, Park No. 7).
- **Not on the map, recorded for completeness:** Packer No. 5, Packer No. 3, Black Creek No. 1, Raven Run, Colbert, Katherine (Trevorton Colliery Co.), Corbin (Excelsior Coal Co.), Locust Run, Repplier Wash. Their names are on the same pages if the map gains these collieries later.
- 1919-10-21 Mike Lupchensky (55), "P...ston Run"?, P&R, image 127. I could not read the colliery name.

### Existing memorial entries that the register confirms or corrects

- Confirmed, same person: Durgund/Burgund and Yochart/Yocob (Locust Spring, 1919-04-14); the Tushco/Tuchko brothers (Cameron, 1919-04-15; the memorial has the 16th); Zelensky = "Ed Elinski" (Maple Hill, 1919-05-05, age 54); Latutskie/Lahutskie (Gilberton, 06-25; memorial has 06-26); Reagan; Brazinski; Anderson; Kozma; Alexander; Bitterman (Pennsylvania, 1919-10-20); Gerrity (Henry Clay, 1919-10-15); Horvack/Horback; Warculonis ("Martin Whichetus"?, 52, Alaska, 1920-01-06); Kervitskie/Kravitskie (Scott, 1920-01-15); Demni/Demi (Maple Hill, 05-05, age 29; memorial has 05-06); Snyder, Meary and Mulroy/"Gilroy" (Bast, 1920-05-05); Lock/"Lacker" (Packer No. 4, 08-09); Billa/Bella; Morecavage; Muir; Statzer/Spatzer; Gatslawski/"Glowatskie" (Midvalley, 1921-03-07); Lefka/"Mike Lesko" (Sayre, 1921-03-08); Kollnoky/"Kolacinsky" (Knickerbocker, 1921-06-22); Tarr; Domer/Domat; Paltenosky/Paternoster; McAndrew(s); Egozla/"Emanuel Gonzale"; Murphy.
- **Corrections to check:**
  - Thomas Allen, Scott: the register has **1921-01-20**, age 48. The memorial has "1920".
  - Alex Gorski, Greenough: the register has **1921-12-24**, age 31. The memorial has "1922-01". His partner **Jno. Coloski (27) is listed as fatal**, not just hurt.
  - Michael Dais (Sioux, 1922-11-16): the register has "Frank Daia?", **Sayre**, 1922-11-16, age 46.
  - Frank Adamavage (Gilberton, 1920-02-21, 45): the register has "Fr. Lembermavage?", Gilberton, **1920-02-19**, age 43. Probably the same man.
  - Peter Reginus (Tunnel Ridge, June 1919, 46): the register has a Tunnel Ridge death on 1919-06-17, age 46, whose name reads like "August Orgemas". Probably the same man.
  - Joseph Andrewlivich (Pennsylvania, 1921): the register has "Jos. Andrecavage", Pennsylvania, 1921-07-08, age 40.
  - William Wasseunas (Draper, 1922, 16): the register has "John Venslunas?", Draper, 1922-02-10, age 18.
  - Joseph Kicklaitis (Primrose, 1919-09-23) and Charles Tushco/Glen Burn are not in the Fenton or Lamb fatal lists. Kicklaitis may have died later of his injuries.

## Accidents/disasters

| Date | Colliery | What | Source / view |
|---|---|---|---|
| 1923-06-26 | Richards (Mount Carmel) | Gas explosion in a tunnel, cause recorded as "lighting cigarette". 5 killed: Harner, Wesloskie, Logan, Sharako, Oswald | Roll 3588, image 487 (cause on the right-hand page) |
| 1919-05-05 | Maple Hill | 3 fatal on one day (Elinski/Zelensky, Derkevicz?, Krapeck). Matches the memorial's "cage dropped 1,100 feet" | Roll 3588, image 119 |
| 1923-12-12 | Lawrence | 2 killed (Raibeck, Dillman) | image 482 |
| 1921-11-02 | Cameron | 3 killed (Angeraskie?, Dolombetskie?, Regelavage?) | image 318 |
| 1921-06-21/22 | Knickerbocker | 3 killed (Becofski, Kolacinsky, Bender). The memorial's gas explosion of 06-22 | image 299 |
| 1920-05-05 | Bast | 3 killed when the cage tipped (already in the memorial) | image 214 |
| 1920-08-18/21 | Sayre | 3 killed in 4 days | image 214 |
| 1936-1974 | all | **Pennsylvania State Archives, RG-43 Dept. of Environmental Resources, Series 74, Anthracite and Bituminous Fatal Mining Accident Reports 1936-1974** (microfilm; anthracite rolls 6483-6488 and 6496). These are narrative fatal-accident reports, useful for adding causes to names already in the memorial. Not read. | e.g. https://oa-psa.libnova.com/view/172311 (1938-42, Roll 6483); 174160 (1942-48); 176042 (1948-52); 177939 (1952-57); 179891 (1957-61); 181969 (1961-74); 198450 (1964-68) |
| undated postcard | Shamokin | "Northumberland County, Shamokin, Pa, Collieries, Mine 'Cave In'", 0113A/B. Pennsylvania State Archives, MG-213 Postcard Collection | https://oa-psa.libnova.com/view/1185653 , /view/1185061 |
| 1918-07-23 (postmark) | Northumberland County | "Injured Being Treated in Mine Hospital", 0077A/B. MG-213 Postcard Collection | https://oa-psa.libnova.com/view/1185589 , /view/1184985 |

## Maps

| Title | Date | Collieries shown | View | Notes |
|---|---|---|---|---|
| "Map of the First and Second Anthracite Coal-Fields of Pennsylvania", by Strauch & Cochran, Mining Engineers, Pottsville | 1871 | **Every colliery in the Southern and Middle fields, as numbered dots with names.** Western Middle examples: Cameron 101, Dan'l Webster 89, Luke Fidler 99, Lambert 100, Royal Oak, Clinton 93, Franklin 92, Henry Clay 91, Big Mountain 96, Buck Ridge 95, Greenback 90, Brady 88, Burnside 97, Bowen 98, Shamokin 102, Hickory Swamp 83, Hickory Ridge 82, Lancaster No. 2 81, Excelsior, Enterprise 84, Margie Franklin, Mt. Franklin 86, Green Ridge 80, Caledonia 79, Coal Mt., Stuartville 59, Reliance 77, Locust Smt. 73, Locust Gap 72, A.S. Wolf 71, Eagle No. 2 70, Merriam 69, Locust Spring, Lady Franklin 76, Ben Franklin 75, Coal Ridge 67, Reno 66, Hannum, Locustdale 68, Keystone 65, Cambrian 60, Hazle Dell 56, Centralia 55, Continental 49, Union 48, Eagle 53, Locust Run 58, Big Mine Run 57, Bast 54, Excelsior 61, Charter Oak 63, Tunnel 62, Pioneer 64, Preston 1-4, Girard, Cuyler 51, Girard Mammoth 50, Mt. Michael 45, Girardville, Bear Ridge 46, Colorado 40, Shenandoah 41, West Shenandoah, Lehigh 42, Wm. Penn 43, Kohinoor 31, Thomas 39, Indian Ridge 30, Plank Ridge 28, Shenandoah City 29, Turkey Run 32, Miller & Maize 38, Gilberton 35, and more. **The legend table** (sheet 2, bottom) lists each colliery by number with **operator, land owner, ash colour and 1870 shipments**. Examples: 16 Mahanoy City, Hill & Harris, 8,718 tons; 17 Elmwood, Lee & Wren, "New"; 18 Tunnel Ridge, George W. Cole, 43,590; 19 St. Nicholas, St. Nicholas Coal Co., 65,089; 20 Suffolk, Suffolk Coal Co., 19,267; 22 Shenandoah, Knickerbocker C. Co., 32,535; 23 Bear Run, Wiggan & Tribles; 24 New Boston; 29 Shenandoah City, Jas. Neill trustee, 59,975; 31 Kohinoor, Richd. Heckscher & Co.; 35 Gilberton, Gilberton Coal Co., 50,812; 36 Draper (2 colls.), Hickory Coal Co., 38,374; 37 Lawrence, Lawrence, Merkle & Co.; 39 Thomas, Thomas Coal Co., 70,919; 40 Colorado No. 1, Philada. Coal Co., 123,550; 43 William Penn, S. E. Griscom & Co.; 49 Continental, Goodridge & Audenried, 37,653; 68 Locustdale, Locustdale Coal Co.; 73-74 Locust Summit/Spring, J. Bartholomew; 178 Alaska, Alaska Coal Co. (Southern field) | https://oa-psa.libnova.com/view/1102872 (sheet 2: IIIF 1369276; sheet 1: 1369275) | Pennsylvania State Archives, RG-17 Land Office, Map Books 1810-1881 (RG-017-YBCC-452), Book 23. Fourteen years older than the 1883 Topographical sheets. Uses its own colliery numbering. Scale bar on sheet 1. Another agent was also looking at this image. |
| "Map of the Union Improvement and other Coal Estates in the N.E. Section of the Middle Coal Field", P. S. Duval & Co. lith. | n.d. (c. 1860s) | Eastern Middle field (Hazleton/Luzerne): **not our area** | https://oa-psa.libnova.com/view/1101684 ; /view/1101689 | RG-17 Map Books |
| "[Iron, Railroad, Canal & Coal Map of Pennsylvania with parts of MD, NY, NJ, OH, VA & WV]" | n.d. | Statewide, small scale | https://oa-psa.libnova.com/view/1101674 | RG-17 Map Books |
| "Draft of 11000 Acres of Iron and Coal Land in the Hazleton and Beaver Meadow or Second Anthracite Coal Field" | n.d. | Hazleton area: not ours | https://oa-psa.libnova.com/view/1101297 | RG-17 Map Books |
| "Map of Shamokin Dam at Sunbury" (J. F. Burgin, 1855) and related Shamokin Dam canal plans | 1831-1855 | Susquehanna canal dam at Sunbury: no collieries | https://oa-psa.libnova.com/view/1101868 | RG-17 |
| Geological Survey (Ashburner) field notebooks/diaries, Rolls 3418-3420 | 1874-1896 | Second Geological Survey working papers. Could include the anthracite survey; not checked | e.g. https://oa-psa.libnova.com/view/1828140 | found by searching "topographic" |

Aerials: searching "aerial" returns 1,856 records, nearly all from other series. I found no pre-1958 aerial coverage of the Western Middle field. WPA mine maps (RG-10, Roll 265-267) cover the bituminous field only.

## Labor events

| Date | Item | Ties to map | View |
|---|---|---|---|
| 1922 (Apr-Aug) | The accident register itself shows **no fatal entries between late March and mid-September 1922** in all five districts: the 1922 anthracite suspension | all | Roll 3588, images 377-391 |
| 1906-1930 | **Pennsylvania State Archives, RG-30 State Police, Series 41, Troop Reports, 1906-1930.** Typed annual troop reports with incident narratives and tables. **Troop C** (Pottsville HQ, which covered the Schuylkill anthracite region) rolls: 1906-1917 (Roll 7533), **1918-1921 (Roll 7534 pt 1)**, **1922-1923 (Roll 7534 pt 2, 225 images)**, 1924-1927 (Roll 7535), 1927-1930 (Roll 7536 pt 1). These should hold strike-duty accounts for the 1922 and 1925-26 strikes. I sampled image 220 of the 1922-23 roll, which is a Montgomery County liquor case, so the reports mix all troop business. Not read in full. | likely Shenandoah/Mahanoy/Shamokin | Troop C 1922-23: https://oa-psa.libnova.com/view/254139 ; 1918-21: /view/254365 ; 1906-17: /view/256218 ; 1924-27: /view/253713 ; 1927-30: /view/252703 |
| 1936-1964 | RG-30 State Police, Series 40, **Strike Reports, 1922, 1932-1964**. Only Roll 744 parts 1-8 (1936-1941) appear online. No 1922 roll found | unknown | https://oa-psa.libnova.com/view/269051 (and 269474, 270837, 271365, 273568, 273595, 274013, 274148) |
| undated | Postcard: "Northumberland County, Shamokin, Pa., Collieries, Digging Coal from a Creek During a Coal Strike", 0121A/B. MG-213 Postcard Collection, subject "Strikes and lockouts--Coal mining" | Shamokin | https://oa-psa.libnova.com/view/1185679 , /view/1185073 |

## Searched, nothing found

These were checked on the rendered page as well as by fetch. "Molly Maguires" gives "No results".

- Molly Maguires; coal and iron police; Kulpmont; "mine inspector"; "warrant map"; "mine disaster" (no colliery hits).
- National Guard: 25 hits, all WWI/WWII posters and the 1944 National Tube Co. guard. Nothing for 1900, 1902 or Shenandoah.
- strike: 21 hits. Only the Shamokin postcard and the State Police strike reports above.
- explosion / disaster / killed: posters, other counties and powder mills.
- Centralia: 1 hit, a 1943 letter to the editor of the *Centralia Cyclone* (RG-13).
- atlas: canal atlas and Atlas Iron & Steel only.
- Accident Reports, Rolls 386-389 (1861-1903) are railroad and street-railway accident reports (RG-14, Bureau of Statistics), not mine records.

Not done: reading causes on the right-hand pages for every name; the 1918 portion of Roll 3588 (images 7-37, a year the memorial already covers); and reading the earlier registers (Roll 3586/3587, 1899-1913) to check the existing memorial entries against them.
