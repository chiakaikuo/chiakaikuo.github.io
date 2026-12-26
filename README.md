# Chia-Kai Kuo Academic Website

Static academic website built from the supplied CV, INSPIRE profile, ORCID profile, and reference-site structure.

## Files

- `index.html`: page content and sections
- `styles.css`: responsive site design
- `script.js`: mobile navigation, active links, publication search, topic/year filters, copy actions and footer year
- `assets/chia-kai-kuo-cv.pdf`: downloadable CV
- `assets/chia-kai-kuo-cv.tex`: LaTeX source for the previous CV design
- `assets/citations/`: downloadable BibTeX records from INSPIRE
- `assets/chia-kai-kuo-portrait.jpg`: portrait image
- `assets/icons/`: locally hosted Lucide icons and their license

## Design and maintenance

The site uses a responsive, light academic layout with system fonts and no build step or external runtime dependencies. Navigation, publications, and BibTeX downloads work without JavaScript. BibTeX copying uses the hosted citation files over HTTP(S); a preview opened directly from disk retains the download links.

The public site is https://chiakaikuo.github.io/ and deploys from the `main` branch. When updating CSS, JavaScript, the portrait, or the CV, update the corresponding version query in `index.html` to avoid stale browser caches.

Selected work and recent highlights are curated separately from the complete publication list. Selected work uses full-width rows: topic and journal on the left, with the formal title, a result summary, and resources on the right. Link related talks where available. Only link slides or recordings that are publicly available; an event record is not a slide deck.

## Updating publications

- Add a list item to `#publication-list` in `index.html`. Use a permanent, unique `id="paper-..."` for sharing. Keep it unchanged when the paper is published.
- Add full names in `data-authors`, space-separated `data-topics` (amplitudes, geometry, correlators, cosmology) and optional `data-keywords`. Years, paper count, arXiv IDs and DOI search terms come from the rendered entries.
- Order by descending display year, preprints first within a year, then journal articles by publication date. Highlight Chia-Kai's name and include arXiv, PDF, DOI when available, and a local BibTeX download. See `assets/citations/README.md` for citation sources. Keep Selected work resources in sync.

Canonical and Open Graph metadata use the public site URL and existing portrait. Update the image dimensions and alternative text if replacing that portrait. Publication links have 44px minimum touch targets; long titles wrap and selected-work rows stack at 800px. Links to individual publications clear filters only when those filters hide the target paper.

## Content verification

- Publications and coauthors: [INSPIRE record](https://inspirehep.net/authors/1945409), individual arXiv records and publisher DOIs linked in the page. The December 2026 update adds [arXiv:2612.31480](https://arxiv.org/abs/2612.31480) and [arXiv:2612.07959](https://arxiv.org/abs/2612.07959) as preprints and records the publication of [Beyond discontinuities](https://doi.org/10.1007/JHEP12(2026)074) in JHEP 12 (2026) 074. The five-point PRD paper uses article number 105022. The ABJM Amplituhedron entry includes its 2024 erratum.
- Institutional email: [MPP theory group directory](https://wwwth.mpp.mpg.de/).
- Talk titles, dates, venues and materials: official CERN Indico, Indico Global, MPI MiS, INFN and NTU-Kyoto event pages linked in the Talks section, with the author's corrections taking precedence. Chia-Kai confirmed that the ICHEP 2024 presentation concerned "BDS ansatz in ABJM via scaffolding triangulations." That entry links to both the conference homepage and the related paper, not the mismatched Indico contribution. Only the month is shown because the exact day is not confirmed for the corrected entry. The September 2026 Pollica talk comes from the official INFN timetable.
- The downloadable CV is the two-page PDF provided by Chia-Kai on 15 November 2026. The website publication list is updated independently when new papers appear.
- The [Harvard CMSA program](https://cmsa.fas.harvard.edu/media/Program_V3_Amplituhedra.pdf#page=4) and [recording](https://www.youtube.com/watch?v=YMMnPhgzQog) identify the May 2024 talk. The [NTU-Kyoto program](https://sites.google.com/view/ntu-kyoto2022/home) lists Chia-Kai as an invited speaker. Do not infer the invitation status of other talks.
- The [doctoral thesis](https://inspirehep.net/literature/2785577) links to INSPIRE. The supplied CV identifies the 2023 NCTS award with the 2022 dimensional reduction paper; the NTU-CTP award is listed separately.
- Research now starts with a short general introduction and organizes four directions around research questions. Selected-work summaries retain their verified scope. The five-point paper links to its public `result.m` ancillary file on arXiv, pinned to version 2. Existing public Berlin slides and CERN slides/video are also accessible from the corresponding selected work. The Pollica program currently lists no slides for this talk.

Research descriptions are grounded in the papers linked within each topic. The overview uses first-person singular for research interests; selected-paper summaries use "we" for collaborative results. Keep the distinction between loop integrands and integrated amplitudes, and avoid presenting conjectured all-order constructions as fully established results. Formal publication titles are not copyedited.

## Updating the CV

Replace `assets/chia-kai-kuo-cv.pdf` with the current CV approved for the public site. Keep the visible CV update date and both PDF version queries in `index.html` synchronized. The older LaTeX source is retained for reference and does not generate the current PDF.

## Portrait

To update the portrait later, replace `assets/chia-kai-kuo-portrait.jpg` with a new image using the same filename.
