# Nandha Babu — React Video Editor Portfolio

A motion-forward portfolio built with React + Vite, Tailwind CSS, GSAP/ScrollTrigger, Framer Motion, and Lenis smooth scrolling.


## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code or terminal.
3. Run:

```bash
npm install
npm run dev
```

Open the localhost URL Vite prints (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Add original videos (easy way)

In PowerShell, inside this project folder:

```powershell
.\add-videos.ps1 "C:\Users\YOU\Downloads\NB Videos"
```

It copies and renames all 12 videos into `public/videos/` automatically. Then `npm run dev`.

## Add original videos (manual way)

Place MP4 videos inside `public/videos/` with these exact filenames:

- `smooth-and-simple-edit.mp4`
- `color-grading.mp4`
- `wedding-match-cut-edit.mp4`
- `motion-graphics-visual-effects.mp4`
- `brand-promotional-edit.mp4`
- `food-product-promotional-edit.mp4`
- `self-fancy-edit.mp4`
- `cinematic-character-edit.mp4`
- `time-remap-3d-motion-design-animation.mp4`
- `celebration-edit-for-1k.mp4`
- `3d-camera-edit.mp4`
- `3d-object-edit.mp4`

No online poster images are used. Each project card displays its actual video. Click the play button/card to play the video inline (no popup). The card preserves the source video aspect ratio after metadata loads. Descriptions are draft copy based on filenames and can be refined after viewing the source videos.

## Update portrait
Replace `public/images/nandha-portrait.png` with the correct portrait, keeping the same filename.

## Update social links
Edit `src/App.jsx`, near the top, in the `socials` object. Instagram currently points to `https://instagram.com/bn7fx`. Add actual Reel URLs before using a dedicated reels gallery.

## Technology
- React + Vite
- Tailwind CSS
- GSAP + ScrollTrigger
- Framer Motion
- Lenis
- Lucide React icons

MongoDB / Node.js admin dashboard is intentionally not connected in this front-end starter. It can be added as a separate authenticated backend/admin feature once hosting and data requirements are decided.


## Add your portfolio videos

Place the 12 MP4 files in `src/assets/` using the exact filenames listed below. The project uses Vite `import.meta.glob` to automatically detect these files. Video playback is inline on the same card; there is no hover-to-play behavior and no modal popup. Source aspect ratio is retained automatically; no video imports need to be edited when you add them.

- `Smooth_and_simple_transition_edit.mp4`
- `color_grading.mp4`
- `color_grading_wedding_match_edit.mp4`
- `Motion_Graphics_Visual_Effects.mp4`
- `Brand_promotional_edit.mp4`
- `Food_and_Product_Promotional_Edit.mp4`
- `Self_fancy_edit.mp4`
- `Cinematic_Character_Edits.mp4`
- `Time_remap_3DMotion_Design_Animation.mp4`
- `Celebration_edit_for_10k.mp4`
- `3d_camera_edit.mp4`
- `3d_object_edit.mp4`
