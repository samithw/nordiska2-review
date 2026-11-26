# Locations network: source and editorial notes

Source read: `/Users/samithw/01_ActiveProjects/WebProjects/NordiskaSolutions/Assets/Brief/nordiska-content.txt` (182 lines), plus the existing Locations page.

- The updated client-approved list is Finland, Malaysia, India, Philippines, Vietnam, UAE, Austria and The Netherlands, in that order. Shared names, slugs, flags and map coordinates are held in `src/data/locations.ts`.
- It specifically states that the first overseas office opened in Malaysia in 2017.
- Company background provides cleantech, water, wastewater and process expertise; market entry, channel development and commercial execution supply the supporting themes.
- Partner-search text names Southeast Asia and UAE among its markets and describes distributors, agents, EPC contractors and strategic partners.
- The source supplies no dedicated country descriptions for India, Vietnam or the Philippines. Their country paragraphs are editorial expansions of the existing location summaries and the company-wide offer, framed as topics for discussion rather than confirmed local capabilities.
- No extra addresses, named representatives, local case studies or office status are asserted. Photos illustrate the countries; they do not show Nordiska premises. Image credits and source links are displayed with each photo. Flags load from FlagCDN.

Production location content is held in `src/data/locationPreview.ts`. The historical filename is retained; it supports the current Locations page and homepage map.

The revised map uses a locally generated SVG silhouette from Natural Earth's public-domain 1:110m land polygons (`ne_110m_land.geojson`, https://github.com/nvkelso/natural-earth-vector). Equirectangular projection; Antarctica omitted. Country-level pin coordinates are defined in the shared location data and projected with the same transform as the land. Flags inside the pins are circular crops of the country flags; pin tips retain the country-level positions. The production map uses `nordiska-eastern-land.svg`: whole Natural Earth land polygons are selected to exclude the Americas, Greenland and Antarctica without cutting the remaining coastlines. Desktop frames the complete eastern land silhouette; mobile uses a softly feathered organic SVG mask for the closer regional view. Pin tips retain their coordinates. Country labels align beside the flag-circle centres, with responsive placement for India and Vietnam to avoid neighbouring pins.

Austria and The Netherlands were added from client feedback. Their introductory copy describes potential support without asserting office addresses, staffing or specific local projects. Photographs: Vienna by Jacek Dylag (https://unsplash.com/photos/5SjAaqqCCmY); Amsterdam by Eirik Skarstein (https://unsplash.com/photos/Vgr-_65__lw).
