# DICOM fusion laboratory / DICOM 融合重建实验室

Status: technical specification, not implemented. Scope: de-identified educational cases only; no clinical navigation or planning outputs.

## Architecture
1. **Local ingestion:** Cornerstone3D / DICOM image loader and dcmjs; drag-and-drop local files, no upload. Support MRI series grouping and transfer-syntax validation. Initially support validated uncompressed MR; explicitly reject unsupported multi-frame/compressed formats until tested. Inspect SeriesInstanceUID, FrameOfReferenceUID, orientation, pixel spacing, slice positions, missing/duplicate slices. De-identification must precede import, including burned-in annotations; no logging of identifiers. Keep data in memory; no telemetry or browser persistent cache. Public GitHub Pages contains only source and synthetic/publicly licensed phantoms.
2. **MPR + volume:** axial/coronal/sagittal linked crosshairs, true patient coordinates, physical scale and window/level; optional GPU volume rendering using vtk.js/Cornerstone3D. Separate SWI blooming from T2 structural lesion boundaries. Never infer dimensions from SWI alone.
3. **Segmentation:** manually reviewed labelmaps for CM core, hemorrhage, brainstem/thalamus, ventricular surface and DVA; DICOM SEG or NIfTI with explicit geometry and provenance. DTI tractography is a separate optional import with uncertainty, not automatically generated from anatomical MRI. Prefer 3D Slicer for initial authoring and validation.
4. **Registration:** select structural reference volume; align other series to that reference with rigid/affine registration (e.g. SimpleITK offline); validate landmarks, overlays, coordinate handedness, frame of reference, motion, distortion and resampling. Deformable atlas registration is a separate research stage, not evidence of patient-specific nuclei or tracts.
5. **Reconstruction:** convert reviewed masks to surfaces (marching cubes, bounded smoothing/decimation); export GLB plus explicit 4x4 transform, coordinate convention and units; preserve patient LPS orientation or record conversion to renderer coordinates. Overlay on slices with visible segmentation boundaries. Distinguish atlas structures, patient-derived surfaces, inferred structures and synthetic markers in UI.
6. **Simulation:** sandbox teaching-only viewing vectors and manually annotated candidate surfaces; no automated optimum route, no real surgical navigation, no collision-free guarantee. Review the uncertainties and potential functional deficits alongside each educational example.

## Acceptance gates
- Phantom with known orientation/spacing: no left/right flip, verify voxel-to-world and world-to-voxel round trip, slice ordering, gantry/oblique geometry and physical measurements against reference.
- Compare 3 orthogonal sections and mesh contours with 3D Slicer. Document landmark target registration error and label overlap/surface-distance metrics; agree tolerances with domain reviewers rather than declaring universal clinical accuracy.
- Missing series, mismatched frame, unsupported encoding, failed segmentation or registration must stop fusion and show explicit error; never silently overlay non-aligned datasets.
- Data remains local; network inspection confirms no patient image or metadata egress. No PHI in Git commits, CI artifacts, analytics or exported demo screenshots.
- Validate desktop Chromium and actual Safari/iOS on synthetic/de-identified data; set memory and frame-rate limits, clear all volumes on exit.
- Require independent neurosurgical and neuroradiology review before distributing educational cases.

## Reference technologies
- https://www.cornerstonejs.org/
- https://github.com/cornerstonejs/cornerstone3D
- https://github.com/OHIF/Viewers
- https://github.com/dcmjs-org/dcmjs
- https://www.slicer.org/
- https://simpleitk.org/
- https://kitware.github.io/vtk-js/
- https://www.dicomstandard.org/current

## Deliverables by milestone
A. Local image viewer and phantom geometry tests.
B. Manual CM/DVA labelmaps and synchronized slice overlays.
C. Reviewed patient-space multi-series fusion with transform manifest.
D. Surface export, independent anatomy review and 3D teaching simulation.
