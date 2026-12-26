# Attack card logos

Optional brand / ecosystem marks for the rolling last-30-days graphic and
`/last-30-days/` preview. Presentation sidecars may set `"logo": "<slug>"` to
point at `public/logos/<slug>.svg` (or `.png` / `.webp`).

- Logos are **not required**. Entries without a logo keep validating and render
  a monogram on the dark tile.
- Prefer crisp SVGs tinted for a dark tile (white fill).
- Fetch / refresh with `npm run logos:fetch`.
- Verify with `npm run logos:check` (missing optional logos are notices only;
  broken `logo` references fail the check).

Most bundled SVGs come from [Simple Icons](https://simpleicons.org/) (CC0).
See `public/ASSET-CREDITS.txt`.
