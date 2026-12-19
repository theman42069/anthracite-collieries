# Old Diamond Colliery: mine map analysis

**Also called:** Locust Summit Colliery, Old Black Diamond Colliery (1855–1873, about 400,000 tons). This is not the 1930s Locust Summit Central Breaker, which reused the name.
**Sources:** PA Mine Map Atlas (minemaps.psu.edu), with georeferenced sheets read through the Atlas map server. Read December 2026.
**Prepared by:** Claude (mine-map-analysis skill)

## Result

**Estimated coordinate: 40.7774, -76.4470.** Confidence: medium-low.

No sheet in the Atlas names Old Diamond, Black Diamond or Locust Summit as an opening near the gap. The point comes from where the known description fits the vein outcrops on the maps:

- The old description puts it on the west side of Locust Creek, opposite Old Locust Gap Colliery and high above the railroad. It worked drifts driven west on the north-dip Mammoth vein: an upper drift 3,800 ft long and a lower drift 3,600 ft long at railroad level.
- On BMSA_6496-022_A, the Mammoth outcrop (crop line No. 8, heavily stripped) arches across the gap near 40.7780, -76.4455. Its west limb runs southwest from about 40.7774, -76.4470. The strip-pit hachures lie on its northwest side, so this limb dips north. That matches "north dip Mammoth".
- The land west of the gap belonged to the **Locust Mountain Summit Improvement Co.** (BMSA_1741-001, BMSA_6479-003, BMSA_2973, IAL_JM-0107). That company is very likely where the name "Locust Summit Colliery" came from. The land east of the gap belonged to the Locust Gap Improvement Co.

The drift mouths would sit where the north-dip Mammoth outcrop meets the creek valley on the west bank. The lower drift would be at railroad level, and the upper drift would be higher up the same slope. A drift 3,600 to 3,800 ft long, driven west along the strike, would reach about -76.459 to -76.460.

## Sheets read

The points were checked against the map server's sheet index. A total of 76 sheets cover 40.776, -76.446.

| Sheet | What it is | Relevant content |
|---|---|---|
| BMSA_6496-022_A | Alaska–Reliance South Sheet, Outcrop | Crop lines 5, 7, 8 (Mammoth) and 9½ across the gap; the key sheet |
| BMSA_1741-001 | Property map (blueprint) | Locust Mountain Summit Improvement Co. west of the gap, Locust Gap Improvement Co. east, Samuel Morgan tract |
| BMSA_6479-003 / -001 | Property and stripping map, 1961–64 | Same tracts; Locust Gap Main Slope and Tender Slope near 40.7713, -76.4441; strip pits from 1961–62 on the Summit tract |
| BMSA_2973 | Reading Anthracite Co. lands map | "Locust Mountain Summit Impt. Co.", Locust Gap Main Slope, Locust Spring Main Slope, Alaska Shaft, faint outcrop labels |
| IAL_JM-0107 / -0108 | Regional ownership map, small scale | "No. 10 Plane" just west of the creek in the gap; "Locust Gap Main Slope, Mammoth"; Summit and Tender slopes |
| WBDO_00F-09-27_A | Underground workings, 1910s–1940s | Gangways crossing the creek and an electric fan slope; no old openings labeled |
| BMSA_0011 | Alaska Colliery, Skidmore and Buck Mountain veins | Covers the gap; no Old Diamond label |
| BMSA_0010 / 0008 / 0001 | Composite workings maps | Railroad pillar reservation; Mt. Carmel C. & I. Co. / Locust Mtn. Summit Impt. Co. boundary |
| PAGS_*, KAGE_*, IAL_JM-0127/0174/0184 | Regional or other areas | Nothing useful at this point; PAGS_PAX-144, PNR_0331, BMSA_1329 and IAL_JM-0141 came back blank here |

**"No. 10 Plane" lead:** IAL_JM-0107 shows a "No. 10 Plane" running north–south just west of Locust Creek, inside the gap. An inclined plane on that side would suit a colliery sitting "high above the railroad". The map's scale is too small and its georeferencing too rough to place the plane closer than a few hundred feet. It is worth checking what railroad or colliery numbered that plane.

## Ground control points (BMSA_6496-022_A against modern features)

The Atlas sheets are already georeferenced. These points check that alignment. They were not used to warp the map again.

| GCP | Description | Modern coordinates | Confidence |
|---|---|---|---|
| 1 | Railroad / Route 901 line through the gap, where it crosses the Mammoth outcrop | 40.7780, -76.4455 | Medium |
| 2 | Locust Gap village street grid (BMSA_6479-003) | 40.7717, -76.4420 | High |
| 3 | Locust Gap Main Slope (BMSA_6479-003, BMSA_2973) | 40.7713, -76.4441 | Medium |
| 4 | Mouth of Locust Creek at Shamokin Creek | 40.7817, -76.4562 | Medium |

The village grid on BMSA_6479-003 falls within about 20 m of the modern village. The small-scale IAL_JM maps are offset by about 0.005° east, so don't use them for coordinates.

## Confidence and gaps

- **Medium-low.** The coordinate comes from geology and land ownership. No opening on any map is labeled with the colliery's name.
- The upper and lower drift mouths may sit apart from each other by up to about 100 m, along the outcrop or up the slope.
- Stripping from 1961–62 on the Summit tract may have destroyed the drift mouths.
- PHUMMIS (ahs.dep.pa.gov) could not be reached during this work, so the mine names for the sheets were not checked there.

## Next steps

1. Retry the PHUMMIS name search on the sheets near 40.777, -76.447, looking for "Diamond", "Black Diamond", "Locust Summit" or "drift".
2. Look on LiDAR hillshade (PAMAP, available in the Atlas as the Hillshade layer) for drift benches or a plane grade on the west slope at 40.777, -76.447 to -76.452.
3. Find out what the "No. 10 Plane" was, using Second Geological Survey reports and railroad histories.
4. Look for Second Geological Survey Mine Sheets of the Western Middle field (1880s). They often mark abandoned drifts by name.
