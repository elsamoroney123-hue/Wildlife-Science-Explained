# Authoring guide: Wildlife Science Explained

**Rule for every post, old and new: 8 deck photos + IUCN Red List species link required.**
(Elsa, 14 December 2026.)

## Field photo deck: 8 photos
- Each post needs **8 photos** in its Field photo deck (`DECK_TARGET` in `src/data/speciesDeck.ts`).
- Photos must be real Wikimedia Commons photos with a **CC0, Public domain, CC BY or CC BY-SA** licence. Never NC or ND.
- Every photo must show the post's own species (or, for place and habitat posts, that place or habitat). Check the file's description and categories.
- Never reuse a photo that is already used anywhere on the site (`public/species-photos`, `public/section-photos`, `src/data/*.json`).
- Aim for variety: adult and young, behaviour, habitat, close-up, in flight or in water.
- Save at web size (about 1200 px on the long edge, optimised JPG) in `public/species-photos/<slug>/<n>.jpg`.
- Credit each photo with author (linked), licence (linked) and Wikimedia Commons, plus a caption of what it shows and where if known.
  - Photos 1–3: `src/data/speciesPhotoCredits.json` + captions and Field ID in `META` in `src/data/speciesDeck.ts`.
  - Photos 4–8: `src/data/speciesPhotoExtras.json` (credit, caption, alt, and `idIndex`, meaning which Field ID card the photo uses).
- If Commons genuinely has fewer than 8 usable free photos, use what exists and add the post to `tools/deck-exceptions.json` with the reason. Never pad with the wrong species or NC images.

## Field ID card: IUCN Red List link
- Every species Field ID card gets a **"View on IUCN Red List ↗"** link to that species' own assessment page:
  `https://www.iucnredlist.org/species/<taxonId>/<assessmentId>`.
- Add it to `src/data/iucnLinks.json`, keyed by the card's exact scientific name: `{ "url": "...", "verified": true }`.
- Find the IDs from the Wikipedia taxobox IUCN citation, then confirm the taxon ID matches Wikidata property P627 (IUCN taxon ID), or that the IUCN page title names the species. Never guess an ID.
- If an ID can't be verified, use `https://www.iucnredlist.org/search?query=<scientific name>` with `"verified": false`. The card then shows "Search the IUCN Red List ↗".

## Research sources
- When a new research paper is used in a post, add it to `src/data/research.ts` and cite it in the post with a link, the same as existing posts.

## Checks before showing Elsa
- `npm run build` and `npx astro check` (0 errors).
- `npm run check:decks` lists any post missing photos, files or IUCN links.
- Never publish without Elsa's go-ahead.

## Bird posts: Merlin Bird ID + eBird links
- Every bird species (posts in the `birds` category) gets an **"Open in Merlin Bird ID"** button under the photo deck and a "Merlin & eBird" row on the Field ID card.
- Add the species to `src/data/ebirdCodes.json`, keyed by scientific name: `{ "code": "<eBird species code>", "name": "<eBird common name>" }`. The links are built from the code:
  - Merlin: `https://merlinbirds.org/species/<code>` (Cornell Lab's official link format; opens the app if installed, otherwise a browser page).
  - eBird: `https://ebird.org/species/<code>`.
- Find the code from Wikidata property P3444 (eBird taxon ID) or the last part of the bird's eBird species page URL. Never guess it. Open `https://merlinbirds.org/species/<code>` and check the page title names the right bird (a wrong code returns an empty title, not an error).
- `npm run check:decks` fails if a bird-category post has a species card with no code.
