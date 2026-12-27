# JatinX Lab: model quality guide

Give this file to any AI tool (or developer) before asking it to build or improve a model.

![Target look](docs/render-reference.png)

The image shows the look to aim for. It is a style target, not a source for shapes or medical detail.

## Prompt

> Upgrade the existing JatinX Lab 3D medical instrument viewer to a premium, realistic medical education experience.
>
> **3D rendering improvements**
> - Use high-quality PBR materials with realistic metallic and transparent surfaces.
> - Add bevels, fine details, accurate geometry and realistic proportions.
> - Implement studio lighting, ambient occlusion, contact shadows and environment reflections.
> - Improve anti-aliasing and render resolution.
> - Use realistic medical instrument textures rather than flat materials.
> - Preserve anatomical and instrument accuracy.
>
> **Viewer improvements**
> - Smooth touch-based 360° rotation.
> - Pinch-to-zoom on mobile.
> - Clickable hotspots positioned accurately on 3D models.
> - Better camera framing and automatic centering.
> - Smooth transitions between instruments.
> - Add optional exploded views where educationally useful.
>
> **UI improvements**
> - Keep the existing dark navy and gold JatinX Lab identity.
> - Improve typography, spacing and information hierarchy.
> - Make controls compact and mobile-friendly.
> - Add subtle animations and polished transitions.
>
> **Technical requirements**
> - Preserve existing functionality and the About, Parts and Quiz tabs inside each model.
> - Optimize models, textures and rendering for Android devices.
> - Avoid unnecessarily heavy models.
> - Maintain responsive desktop and mobile layouts.
>
> Do not replace the existing models with static images. Improve the actual interactive 3D models and their rendering. Do it step by step.

## Project rules

- Must work well on a low-cost Android phone.
- No account or login. No Quiz tab in the main navigation (each model keeps its own quiz).
- Flag any medical fact that needs checking by a clinical instructor.
- Record the source and licence of every 3D model.
- Do not copy textbook text or figures.
- Keep existing features working. The site is a study aid, not clinical guidance.

## Where the code is

- `index.html` is the live app. It holds its own embedded copy of each model page.
- The separate `*.html` model pages must be changed together with that embedded copy. Some are older versions.
- Already applied: studio reflections, soft contact shadows and smooth zoom to a tapped part.
- Not done: true ambient occlusion (heavy for low-cost phones) and shapes measured from real instruments.
