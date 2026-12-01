# Assets

Image assets for the app live here (SVG preferred). Olee (balloon) and Liny (ball)
currently use inline SVG artwork in `index.html`.

Current asset references:

- `costumes/<id>.svg` — eight costume SVG paths referenced by `app.js` and displayed
  in the costume shelf. IDs are listed in
  `.kiro/specs/moonlight-points-costume-unlocks/requirements.md`.

Planned character asset locations, if the inline artwork is replaced:

- `characters/olee.svg`
- `characters/liny.svg`

The `asset-check` hook in `.kiro/hooks/` flags any referenced image that is missing.
