"use client";

import CaseStudyLayout, { CaseStudyConfig } from '@/components/CaseStudyLayout';

const IMG = '/images/case-studies/orvane';
const MW = '/images/manufacturing-websites';

const config: CaseStudyConfig = {
  kicker: 'Case File · 19 · Manufacturing',
  pkg: 'Concept study · Blender + three.js',
  title: 'ORVANE',
  italicWord: '',
  tagline: (
    <>
      A website for a precision manufacturer that lets a buyer walk the
      factory floor before they ever visit. ORVANE is a fictional company,
      built as a concept study to show what a manufacturer&apos;s website
      can do when the plant itself is the sales pitch.
    </>
  ),
  heroImage: `${IMG}/cover.webp`,
  liveUrl: 'https://orvane-concept.vercel.app',
  fullImages: true,
  metaStats: [
    { value: '6', label: 'Stops on the floor' },
    { value: '292 KB', label: 'Factory model' },
    { value: '1', label: 'Exploded product' },
    { value: 'Concept', label: 'Status' },
  ],

  marquee: ['Blender', 'three.js', 'Virtual Factory Tour', 'Exploded Product View', 'Scroll Camera', 'Meshopt', 'Manufacturing'],

  challenge: {
    narrative: (
      <>
        <p>
          A manufacturer can spend decades and tens of millions on machines,
          people and process, and then describe all of it on a website with a
          stock photo and the words &ldquo;quality, precision, service&rdquo;.
        </p>
        <p>
          The buyers who matter most are often the ones who will never visit.
          A procurement team in another country has to judge capacity,
          tolerances and reliability from a screen. When the website
          can&apos;t show those things, the supplier looks like every other
          supplier, and the conversation starts with price.
        </p>
        <p>
          ORVANE asks a simple question: what if the website gave those
          buyers the site visit instead?
        </p>
      </>
    ),
    bullets: [
      'Real capability hidden behind generic copy and stock photography',
      'Overseas buyers who cannot visit before they shortlist',
      'Products that are hard to judge from a flat photo',
      'Sales calls spent explaining what the website should have shown',
    ],
  },

  strategy: [
    {
      label: 'Goals',
      narrative: <p>Each goal had to be something a buyer could actually do on the page.</p>,
      rowsLabel: 'What done means',
      rows: [
        { title: 'See the scale in the first screen', description: 'The page opens on the whole hall with every machine running, before any copy is read.' },
        { title: 'Walk the floor in order', description: 'Scrolling flies the camera from the aerial view to the machining line, the weld cell, the crane bay and the product.' },
        { title: 'Inspect a product properly', description: 'A planetary gearbox can be turned, opened up and run, so a buyer sees how it is built, not only how it looks.' },
        { title: 'Explore without a script', description: 'A free mode lets the visitor orbit the hall and open any of six pinned stations.' },
      ],
    },
    {
      label: 'Scope',
      narrative: (
        <p>
          One landing page for a fictional precision manufacturer: a
          2,600 m² hall with machining centres, a robotic weld cell, a gantry
          crane, an inspection line and a metrology lab, plus one product to
          take apart.
        </p>
      ),
      rowsLabel: 'In scope',
      rows: [
        { title: 'Factory hall modelled by script in Blender, with named moving parts' },
        { title: 'Scroll-driven camera tour in four chapters' },
        { title: 'Interactive 5:1 planetary gearbox with an explode control' },
        { title: 'Free explore mode with six pinned stations' },
        { title: 'Frame-accurate recording mode for LinkedIn video' },
      ],
    },
  ],

  solution: {
    narrative: (
      <>
        <p>
          Everything in the scene is built by two Python scripts in Blender:
          one for the hall and one for the gearbox. Because the models are
          generated, a change to the layout is a code change and a re-export,
          not a week of manual modelling.
        </p>
        <p>
          The moving parts carry names in the model file, so the browser can
          find them and run them. Robots weld, CNC spindles turn, the crane
          travels the bay and crates move down the conveyor while the camera
          follows the scroll.
        </p>
      </>
    ),
    items: [
      { title: 'Scripted Blender models', description: 'build_facility.py and build_gearbox.py generate the hall and the product, then export compressed GLB files.' },
      { title: 'Scroll camera', description: 'Each chapter has a camera stop. Scroll position blends between them, so the tour feels guided without taking control away.' },
      { title: 'Take it apart before you buy it', description: 'The gearbox opens with a slider, runs at the press of a button, and names each part when clicked.' },
      { title: 'Explore the floor', description: 'Orbit, zoom and tap six pins: machining, welding, the 40 t crane, the slewing ring, inspection and the metrology lab.' },
    ],
    tech: ['three.js', 'Blender 4.2 (Python)', 'Vite', 'GLTF + Meshopt', 'UnrealBloom', 'OrbitControls', 'Headless Chrome capture'],
  },

  validation: {
    label: 'Built to load',
    narrative: <p>A 3D factory is only useful if it opens quickly on an ordinary laptop or phone.</p>,
    rowsLabel: 'Checks',
    rows: [
      { title: 'Small files', description: 'The full factory hall is a 292 KB model file and the gearbox 576 KB, both meshopt-compressed.' },
      { title: 'Lighter on phones', description: 'Phones and touch devices get a lower pixel ratio and no multisampling, and the 3D pauses when it is off screen.' },
      { title: 'A fallback', description: 'If WebGL is unavailable the page still shows the rendered poster and all of the copy.' },
    ],
  },

  clips: [
    { src: `${MW}/orvane-tour.mp4`, poster: `${MW}/orvane-tour.webp`, title: 'Screen recording · the scroll tour, gearbox and explore mode' },
  ],

  results: {
    stats: [
      { value: '6', label: 'Pinned stations' },
      { value: '4', label: 'Tour chapters' },
      { value: '686', label: 'Lines of Blender Python' },
      { value: '868 KB', label: 'All 3D models' },
    ],
  },

  gallery: [
    { image: `${IMG}/machining.webp`, caption: 'Machining centres, the first stop on the tour' },
    { image: `${IMG}/weld-cell.webp`, caption: 'Robotic weld cell, two robots sharing a positioner' },
    { image: `${IMG}/slewing-ring.webp`, caption: 'A 6 m slewing ring in the large-assembly bay' },
    { image: `${IMG}/gearbox.webp`, caption: 'The planetary gearbox, opened up' },
    { image: `${IMG}/closing.webp`, caption: 'The closing call to action over the full hall' },
    { image: `${IMG}/explore.webp`, caption: 'Explore mode with the six pinned stations' },
  ],

  next: {
    title: 'AQUERON',
    url: '/work/case-studies/aqueron/',
    image: '/images/case-studies/aqueron/cover.webp',
  },
};

export default function OrvanePage() {
  return <CaseStudyLayout config={config} />;
}
