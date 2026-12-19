// The fixed photo slots: folder, file name (no extension), what goes there, shape.
// Keep in step with HOW_TO_UPDATE.md. A new project adds its own rows here.
const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${String(a + i).padStart(2, '0')}`);

export const slots = [
  ['home', ['hero'], 'Hero picture beside the work index (plant or garden photo)', '4:5 portrait, 1600 px or more'],
  ['home', ['portrait'], 'Your portrait, About section', '4:5 portrait'],
  ['home', ['og-card'], 'Social share card (optional; else the branded card is used)', '1200 × 630'],
  ['mek-warehouse', ['hero'], 'Main card and hero image', '16:9'],
  ['mek-warehouse', ['facade-01', 'facade-02', 'facade-03'], 'Facade variations, minimal to premium', 'about 2:1'],
  ['mek-warehouse', ['entrance-01', 'entrance-02', 'entrance-03'], 'Entrance staircase variations', 'about 2:1'],
  ['mek-warehouse', ['lobby-planter', 'ground-floor-planter', 'first-floor-planter', 'second-floor-planter'], 'Indoor planter designs', 'any'],
  ['mek-warehouse', ['drawing-planter-plan'], 'Optional AutoCAD planter plan', 'white background, drawing area only'],
  ['kompally-residence', ['hero'], 'Main card and hero (pond model)', '16:9'],
  ['kompally-residence', ['site-today', 'model-pond'], '"Today / Proposed" pair', 'any (two-up, not a slider)'],
  ['kompally-residence', ['before-01', 'after-01'], 'Optional true before/after pair of the same view (slider)', 'identical framing'],
  ['kompally-residence', ['drawing-pond-section', 'drawing-pond-isometric', 'drawing-pond-lighting'], 'Pond: section A-A, pipe isometric, lighting and pump schematic', 'white background, drawing area only'],
  ['kompally-residence', ['drawing-vg-irrigation', 'drawing-vg-pump', 'drawing-pz-levels', 'drawing-front-planting'], 'Garden layouts', 'white background, drawing area only'],
  ['kompally-residence', ['drawing-a-02', 'drawing-p-02', 'drawing-pa-a-01', 'drawing-bp-a-02', 'drawing-bp-e-01', 'drawing-fy-a-03', 'drawing-fy-s-01', 'drawing-pz-a-03', 'drawing-pl-a-01', 'drawing-pl-a-03', 'drawing-vg-a-05', 'drawing-vg-p-02', 'drawing-sw-a-02'], 'Selected drawing sheets (others kept in _not-on-site)', 'white background, drawing area only, title block removed'],
  ['kompally-residence', ['render-memorial-mandapam', 'render-wall-niche', 'render-front-yard'], 'Renders (render-front-yard is the card picture)', 'any'],
  ['kompally-residence', range('gallery', 1, 6), 'Extra site photos or renders', 'any'],
  ['pedda-amberpet-farmhouse', ['hero'], 'Best site photo', '16:9'],
  ['pedda-amberpet-farmhouse', ['drawing-landscape-plan'], 'Colour AutoCAD landscape plan', 'white background, drawing area only'],
  ['pedda-amberpet-farmhouse', range('gallery', 1, 4), 'More site photos', 'any'],
  ['jubilee-hills-residence', ['hero'], 'Installed planting, main view', '16:9 or 4:3'],
  ['jubilee-hills-residence', range('gallery', 1, 6), 'Installed planting photos', 'any'],
  ['jubilee-hills-residence', ['before-01', 'after-01'], 'Optional before/after pair of the same view (slider)', 'identical framing'],
  ['terrace-garden-vanasthalipuram', ['hero', 'pergola', 'view-on-house', 'gallery-01'], 'SketchUp 3D views', 'hero 16:9'],
  ['terrace-garden-vanasthalipuram', ['drawing-top-plan'], 'Top plan', 'white background'],
  ['continental-hospitals', ['hero', 'gallery-01', 'gallery-02'], 'Lobby photos', 'hero 16:9'],
  ['royal-villas-shamshabad', ['hero', ...range('gallery', 1, 6)], 'Installed photos (indoor and outdoor)', 'hero 16:9'],
  ['pdfs', ['Rushikesh_Teja_Resume', 'Rushikesh_Teja_Landscape_Portfolio_2026'], 'Download buttons (.pdf)', 'PDF'],
];
