# Chia-Kai Kuo Academic Website

Static academic website for Chia-Kai Kuo. Open `index.html` to preview it locally. No build step is required.

## Files

- `index.html`: profile, recent highlights and research links
- `research.html`: research topics, selected work and related resources
- `publications.html`: complete publication list
- `talks.html`: recordings and chronological talk list
- `cv.html`: academic CV and PDF download
- `styles.css`: responsive site design
- `script.js`: mobile navigation, legacy homepage links and footer year
- `papers.js`: publication search, topic/year filters and copy actions on Publications and Research
- `assets/chia-kai-kuo-cv.pdf`: downloadable CV
- `assets/slides/`: speaker-provided talk slides
- `assets/chia-kai-kuo-cv.tex`: LaTeX source for the previous CV design
- `assets/citations/`: downloadable BibTeX records from INSPIRE
- `assets/chia-kai-kuo-portrait.jpg`: portrait image
- `assets/icons/`: locally hosted Lucide icons and their license

## Design and maintenance

Navigation, publications and BibTeX downloads work without JavaScript. BibTeX copying uses hosted citation files over HTTP(S); a preview opened directly from disk retains the download links.

The public site is https://chiakaikuo.github.io/ and deploys from the `main` branch. Update asset version queries wherever a changed file is referenced. Keep navigation, the active page (`aria-current="page"`), contact details and profile URLs consistent across all five pages. [Google Scholar](https://scholar.google.com/citations?user=U-gLBQcAAAAJ&hl=en), INSPIRE and ORCID appear in the homepage profile and all footers; Publications also links to Scholar and INSPIRE.

Keep existing section and article IDs stable. For example, `script.js` redirects a legacy link such as `/#paper-abjm` to `publications.html#paper-abjm`. Use direct page links for new references. Recent highlights on Home and selected papers under their Research topics are curated separately from the full list. Only link slides or recordings that are publicly available; an event record is not a slide deck.

## Updating publications

- Add a list item to `#publication-list` in `publications.html`. Use a permanent, unique `id="paper-..."` for sharing. Keep it unchanged when the paper is published.
- Add full names in `data-authors`, space-separated `data-topics` (amplitudes, geometry, correlators, cosmology) and optional `data-keywords`. Years, paper count, arXiv IDs and DOI search terms come from the rendered entries.
- Keep the four publication filters independent of the three research directions. The combined `research.html#amplitudes-and-correlators` section retains the `#amplitudes` (also `#loops`) and `#correlators` subsections and their separate `?topic=amplitudes` and `?topic=correlators` links.
- Use `amplitudes` for explicit scattering calculations and infrared structure, and `geometry` for positive geometries, their boundaries and canonical forms. Other topics can overlap.
- Order by descending display year, preprints first within a year, then journal articles by publication date. Highlight Chia-Kai's name and include arXiv, PDF, DOI when available, and a local BibTeX download. See `assets/citations/README.md` for citation sources. Keep Selected work resources in sync.

Each page has its own canonical URL and Open Graph metadata. Update the image dimensions and alternative text if replacing the portrait. Links to individual publications clear filters only when those filters hide the target paper.

## Content verification

- Publications and coauthors: [INSPIRE record](https://inspirehep.net/authors/1945409), individual arXiv records and publisher DOIs linked in the page. The December 2026 update adds [arXiv:2612.31480](https://arxiv.org/abs/2612.31480) and [arXiv:2612.07959](https://arxiv.org/abs/2612.07959) as preprints and records the publication of [Beyond discontinuities](https://doi.org/10.1007/JHEP12(2026)074) in JHEP 12 (2026) 074. The five-point PRD paper uses article number 105022. The ABJM Amplituhedron entry includes its 2024 erratum.
- Institutional email: [MPP theory group directory](https://wwwth.mpp.mpg.de/).
- Talk titles, dates, venues and materials: official CERN Indico, Indico Global, MPI MiS, INFN and NTU-Kyoto event pages linked in the Talks section, with the author's corrections taking precedence. The September 2026 Pollica talk comes from the official INFN timetable.
- The [ICHEP slides](assets/slides/bds-local-integrand-abjm-ichep-2024.pdf) confirm the title "BDS Local Integrand in ABJM Theory" and date, 20 July 2024. Retain the conference homepage and the related paper "BDS ansatz in ABJM via scaffolding triangulations," not the mismatched Indico contribution.
- The Geometry and Scattering Amplitudes Journal Club announcement confirms the [twistor-string talk](assets/slides/twistor-string-journal-club-2022.pdf) on 5 July 2022. The announced title uses "maps" as in the related paper.
- The downloadable CV is the two-page PDF dated 23 December 2026. The website publication list is updated independently when new papers appear.
- The CV lists the Brown University online seminar. Its [slides](assets/slides/chambers-in-loop-geometry-brown-2026.pdf) confirm the title, "Chambers in Loop Geometry," and date, 30 November 2026.
- The [Harvard CMSA program](https://cmsa.fas.harvard.edu/media/Program_V3_Amplituhedra.pdf#page=4) and [recording](https://www.youtube.com/watch?v=YMMnPhgzQog) identify the May 2024 talk. The [NTU-Kyoto program](https://sites.google.com/view/ntu-kyoto2022/home) lists Chia-Kai as an invited speaker. Do not infer the invitation status of other talks.
- The [doctoral thesis](https://inspirehep.net/literature/2785577) links to INSPIRE. The supplied CV identifies the 2023 NCTS award with the 2022 dimensional reduction paper; the NTU-CTP award is listed separately.
- Home and Research list positive geometry, scattering amplitudes & correlators, and cosmology & gravity in that order. The five-point paper links to its public `result.m` ancillary file on arXiv, pinned to version 2. Existing public Berlin slides and CERN slides/video are also accessible from the corresponding selected work. The Pollica program currently lists no slides for this talk.

Research descriptions are grounded in the papers linked within each topic. The overview uses first-person singular for research interests; selected-paper summaries use "we" for collaborative results. Keep the distinction between loop integrands and integrated amplitudes, and avoid presenting conjectured all-order constructions as fully established results. Formal publication titles are not copyedited.

## Updating the CV

Replace `assets/chia-kai-kuo-cv.pdf` with the current CV approved for the public site. Keep the visible PDF update date in `cv.html` and the PDF version queries in both `index.html` and `cv.html` synchronized. The older LaTeX source is retained for reference and does not generate the current PDF.

## Portrait

To update the portrait later, replace `assets/chia-kai-kuo-portrait.jpg` with a new image using the same filename.
