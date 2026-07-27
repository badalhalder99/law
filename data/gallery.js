/* ===========================================================================
   data/gallery.js — the office tour. Captions live in i18n under
   `about.gallery.<id>.{title,caption}`.

   `plate` picks one of the drawn compositions in render.js galleryPlate().
   No photography is licensed for this demo, so each frame is generated SVG at
   a fixed aspect ratio — it scales cleanly in the lightbox and there is
   nothing to 404. Replace with real photography by giving an entry an `img`
   and the renderer switches to <img> without any other change.
   =========================================================================== */

export const gallery = [
  { id: 'dubai-reception', office: 'dubai',      plate: 'colonnade', img: null, wide: true },
  { id: 'dubai-boardroom', office: 'dubai',      plate: 'table',     img: null },
  { id: 'paris-library',   office: 'paris',      plate: 'shelves',   img: null },
  { id: 'paris-facade',    office: 'paris',      plate: 'facade',    img: null },
  { id: 'casa-atrium',     office: 'casablanca', plate: 'atrium',    img: null, wide: true },
  { id: 'casa-meeting',    office: 'casablanca', plate: 'table',     img: null },
];

export const galleryFor = (office) => gallery.filter((g) => g.office === office);
