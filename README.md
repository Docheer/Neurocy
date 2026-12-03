# Neurocy — Brainstem Cavernoma Surgical Atlas

脑干及丘脑海绵状血管瘤三维解剖与手术入路教学平台 · v0.5.2（开发预览）

## Run / 运行

Use an HTTP server (not a file attachment preview). All required 3D files and JavaScript libraries are hosted within this repository.

```sh
python3 -m http.server 8000
```

Codespaces: open port 8000 in the Ports tab. GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root) → Save. Expected Pages URL after successful publication: https://docheer.github.io/Neurocy/ (not yet confirmed live).

## Anatomy assets

20 original OBJ files in `assets/` provide midbrain, pons, medulla, thalamus, cerebral peduncles, superior/inferior colliculi, third/fourth ventricles, cerebellum and internal capsule. Source: [ssrpw2/brain-atlas, brain_obj](https://github.com/ssrpw2/brain-atlas/tree/main/brain_obj), BodyParts3D v4.0. Common native coordinates are preserved; viewer applies a rigid axis transformation and common centering, plus display colors.

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.
- [Official current licence](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)
- [2026 licence update](https://dbarchive.biosciencedbc.jp/update_histories/180): legacy OBJ header comments may still show CC BY-SA 2.1 Japan; official download data now CC BY 4.0.
- Mitsuhashi et al., Nucleic Acids Research 2009, doi:10.1093/nar/gkn613.
- Three.js r160 (MIT), vendored in `vendor/`, see `vendor/LICENSE-three.txt`.

## Teaching evidence

PubMed: [midbrain](https://pubmed.ncbi.nlm.nih.gov/34920427/), [pons 1](https://pubmed.ncbi.nlm.nih.gov/35334459/), [pons 2](https://pubmed.ncbi.nlm.nih.gov/35334460/), [medulla](https://pubmed.ncbi.nlm.nih.gov/35594887/), [thalamus](https://pubmed.ncbi.nlm.nih.gov/37209072/), [safe entry zones](https://pubmed.ncbi.nlm.nih.gov/36681989/).

## Validation status

- Committed source and 20 original atlas meshes, with vertex/face presence checked during import.
- WebGL browser/device rendering, anatomical orientation, mesh registration and touch interactions must still be validated.
- No invented anatomy fallback; error messages are displayed if the renderer or meshes fail to load.
- Surface markers are manual educational points, not validated safe entry zones.
- Cranial nerve nuclei, tracts, vascular anatomy, lesion meshes and surgical corridor registration remain future work.
- Candidate exposure discussions are educational, not automatic patient-specific surgery recommendations.
- Do not upload identifiable clinical data to this public repository.

## Acceptance checklist

- 20/20 meshes loaded; no external CDN dependencies.
- Desktop drag/zoom, mobile drag/pinch, view buttons, visibility, opacity, picking and reset verified.
- Anterior/posterior/lateral anatomical landmarks and spatial registration reviewed by a neurosurgeon.
- No clinical route overlay until landmark-based registration and expert review.
