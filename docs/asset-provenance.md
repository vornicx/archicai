# Asset Provenance — Archic Website

Project mode: `production`

| Asset | Source / owner | Licence / permission | Represents actual client reality? | Production status | Replacement required? |
|---|---|---|---|---|---|
| `/brand/archic-symbol-2026.svg` | Archic | Canonical identity asset | yes | approved | no |
| `/brand/archic-lockup-dark.svg` | Archic | Canonical identity asset | yes | approved | no |
| `/brand/archic-lockup-light.svg` | Archic | Canonical identity asset | yes | approved | no |
| Favicons and install icons in `public/` | Archic | Raster derivatives of the canonical symbol | yes | approved | no |
| `/og-image.png`, `/og-image-en.png` | Archic | Repository-owned social identity cards | yes | approved | no |
| `/media/sky/sky-{portrait,wide}-*.webp` | Rise DHMN / Wikimedia Commons, [File:Cirrus-cumulus clouds in the sky.jpg](https://commons.wikimedia.org/wiki/File:Cirrus-cumulus_clouds_in_the_sky.jpg) | CC BY 4.0 — cropped, resized and re-encoded to WebP; credited on Home and Lab | no; generic sky atmosphere, not a weather observation | approved | no |
| `/media/work/pupit-paseo.jpg` | Pupit & Co storefront repository, `vornicx/milo-co/assets/paseo.jpg` (homepage hero) | Original project asset reused for the owner’s portfolio | actual storefront photograph, not a screenshot | approved for portfolio | no |
| `/software/hospitality-preview.svg` | Archic | Repository-authored white-label derivative | no; fictional product demonstration | approved with visible demo label | no |
| `/software/mobility-preview.svg` | Archic | Repository-authored white-label derivative | no; fictional product demonstration | approved with visible demo label | no |
| `/software/real-estate-preview.svg` | Archic | Repository-authored white-label derivative | no; fictional product demonstration | approved with visible demo label | no |
| Unsplash photo `1RDclPFRD2w` / `photo-1763238273638-3264cf27298a` | Liana S / Unsplash | Unsplash License | no; architectural art-direction material | approved for Archic brand atmosphere only | no |
| Unsplash photo `klzoYhlqIds` / `photo-1776514222617-cd3d0139c926` | Jonas Gerlach / Unsplash | Unsplash License | no; architectural art-direction material | approved for service/editorial imagery | no |
| Unsplash photo `-OTmtUunRlo` / `photo-1778880983920-734f2958475e` | Edgar / Unsplash | Unsplash License | no; architectural art-direction material | approved for service/editorial imagery | no |
| Unsplash photo `WDKmqJZDSvc` / `photo-1770929356223-639d10f7feee` | ionut dobre / Unsplash | Unsplash License | no; representative Puerto Banús yacht/marina photography | approved only when clearly presented as representative/concept imagery | replace with authorised client fleet photography if used as inventory proof |
| `/media/work/mafesur-{720,1024}.webp` (from mafesur.es public website) | Mafesur public website | public project source used in Archic Mafesur build; archived locally 2026-11 | yes; Mafesur premises/project context | approved as portfolio context, credited on Home | replace with client master when available |
| `/media/work/yacht-*.webp`, `/media/work/cosmo-*.webp` | Unsplash photos `WDKmqJZDSvc` and `klzoYhlqIds` above | Unsplash License; archived locally as WebP 2026-11 | no; representative | credited as representative on Home | no |
| `src/assets/concept/work-realestate.jpg` | Unknown from repository evidence | Not documented | no; representative concept only | archived; excluded from production imports | no; do not ship |
| `src/assets/concept/work-bocana.jpg` | Unknown from repository evidence | Not documented | no; representative concept only | archived; excluded from production imports | no; do not ship |
| `src/assets/concept/work-automotive.jpg` | Unknown from repository evidence | Not documented | no; representative concept only | archived; excluded from production imports | no; do not ship |
| `src/assets/concept/archic-*-system.webp` | Unknown from repository evidence | Not documented | no; visual direction only | archived; excluded from current production imports | no; do not ship |
| User-approved generated art-direction reference, 2026-08-31 | OpenAI image generation | reference supplied/approved in conversation | no | reference-only; not shipped as page imagery | no |

## Rules

- Stock/reference photography is art direction, never proof of a client's actual people, premises, products, inventory, fleet, food or outcomes unless the table explicitly says otherwise.
- Marbella Boat Charter representative photography must be labelled so it cannot be read as actual fleet inventory.
- White-label product derivatives retain useful workflow logic while removing identity, credentials, contacts and private operational data.
- Every public demo surface remains labelled as demo/concept where relevant.
- Generated direction imagery remains reference-only unless a future production decision documents source, rights and intended representation.
- `assets.verified: true` applies only to the active production graph. Archived concept files remain deliberately outside that graph.

## Weather city index — `public/lab/weather/cities.json`
- Derived from GeoNames (https://www.geonames.org/) dumps `cities5000.zip`, `admin1CodesASCII.txt`, `alternateNamesV2.zip`, downloaded 2026-11-09.
- License: Creative Commons Attribution 4.0 (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/ — attribution in the Weather footer.
- Coverage: populated places above 5,000 inhabitants only. Generated by `scripts/build-weather-cities.mjs`; coordinates unaltered.

## Local AI community home (2026-12-29)
The Open Signal schematic in `ArchicLocalHome.tsx` and bilingual Open Graph PNGs under `public/media/local-ai/` are original programmatic Archic-composed artwork based on the canonical symbol; no third-party photography or fabricated hardware data. Geist used on the website under its existing OFL license; Open Graph artwork typeset with DejaVu Sans (Bitstream Vera/DejaVu license). The directory links straight to official project sources. Qwen2.5 reference file sizes from https://ollama.com/library/qwen2.5/tags (checked 2026-12-29); runtime sizing is explicitly hypothetical. No new hosted telemetry or external data transfer.

### Local AI editorial cover
- `public/media/local-ai/personal-computing.webp`: Firma Hagblom-Foto, Alvin/Universitetsbiblioteket, Lunds universitet. Woman at a computer intended for email, Lund, 1998. Public domain; [source](https://commons.wikimedia.org/wiki/File:Woman_at_a_computer_intended_for_email.png). Resized and converted to WebP; cover presentation via CSS. The photograph is historical, not a depiction of product users.
- `public/media/local-ai/midas-brand.webp`: original Midas project brand banner (owner's repository, [source](https://github.com/vornicx/Midas/blob/main/docs/brand/banner.png)), resized and converted to WebP; no invented product screenshot.
- `public/media/local-ai/research-computation.webp`: NASA Ames Research Center, Paul Kutler at IBM 2250 computer station, 1973, public domain; [source](https://commons.wikimedia.org/wiki/File:IBM_2250_computer_station_with_Paul_Kutler_(ARC-1973-A73-4294).jpg). Converted to WebP; crop and monochrome treatment via CSS. Historic illustration, no implied endorsement.
