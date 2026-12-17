"use client";

import CaseStudyLayout, { CaseStudyConfig } from '@/components/CaseStudyLayout';

const IMG = '/images/case-studies/aqueron';
const MW = '/images/manufacturing-websites';

const config: CaseStudyConfig = {
  kicker: 'Case File · 20 · Water Infrastructure',
  pkg: 'Concept study · Next.js + Blender',
  title: 'AQUERON',
  italicWord: '',
  tagline: (
    <>
      A website for a water-treatment engineering firm that explains how a
      plant works by letting people follow the water through it. AQUERON is
      a fictional company, built as a concept study for engineering firms
      that sell complex infrastructure.
    </>
  ),
  heroImage: `${IMG}/cover.webp`,
  liveUrl: 'https://aqueron.vercel.app',
  fullImages: true,
  metaStats: [
    { value: '6', label: 'Process stages' },
    { value: '9', label: 'Pages' },
    { value: '~370', label: 'Draw calls' },
    { value: 'Concept', label: 'Status' },
  ],

  marquee: ['Next.js', 'React Three Fiber', 'Blender', 'Process Visualisation', 'Interactive Equipment', 'Water Treatment', 'Performance'],

  challenge: {
    narrative: (
      <>
        <p>
          A water-treatment plant is bought by a room of people who
          understand different parts of it. An engineer wants to see the
          process, a finance director wants to know what it costs to run, and
          a council member wants to know it will be safe.
        </p>
        <p>
          Most engineering websites answer none of them well. They show a
          finished plant from the air and a list of services, and leave the
          explaining to a long first meeting with a slide deck.
        </p>
        <p>
          AQUERON tests a different approach: let the website explain the
          process, in plain words, before anyone books that meeting.
        </p>
      </>
    ),
    bullets: [
      'A process that is hard to picture from text and photos',
      'Buyers with very different technical backgrounds',
      'Jargon that loses the non-engineers in the room',
      'Heavy 3D that would be too slow for a real sales site',
    ],
  },

  strategy: [
    {
      label: 'Goals',
      narrative: <p>Each goal was written for one of the people in that buying room.</p>,
      rowsLabel: 'What done means',
      rows: [
        { title: 'Follow the water', description: 'Scrolling moves through intake, settling, filtration, membrane treatment, disinfection and supply, one stage at a time.' },
        { title: 'Plain language', description: 'Every stage says what the equipment does and why it matters for running, maintaining and paying for the plant.' },
        { title: 'See inside the equipment', description: 'A pump study opens up an end-suction centrifugal pump part by part.' },
        { title: 'Fast enough to be a real website', description: 'Text and navigation load first, and the 3D arrives behind them without blocking the page.' },
      ],
    },
    {
      label: 'Scope',
      narrative: (
        <p>
          A nine-page site for a fictional firm: home with the plant journey,
          a 3D plant tour, the pump study, and pages for capabilities,
          technologies, industries, projects, about and contact.
        </p>
      ),
      rowsLabel: 'In scope',
      rows: [
        { title: 'Treatment plant and pump modelled by script in Blender' },
        { title: 'Six-stage scroll journey with callouts on the equipment' },
        { title: 'Free 3D plant tour' },
        { title: 'Interactive pump explorer' },
        { title: 'Recording script for 16:9 and 4:5 video' },
      ],
    },
  ],

  solution: {
    narrative: (
      <>
        <p>
          The plant and the pump come from two Blender Python scripts, about
          1,400 lines between them. The site is Next.js with React Three
          Fiber, and the visual direction came from a design-system board:
          blue-hour light, thin type, boxed callouts and ring hotspots.
        </p>
        <p>
          Anything that looks like plant data is labelled as an example, and
          every project is labelled as a concept. The copy went through two
          rewrites to remove buzzwords and explain process terms in ordinary
          language.
        </p>
      </>
    ),
    items: [
      { title: 'Plant journey', description: 'Six stages on the homepage. Each one moves the camera to the equipment and explains it in a short panel.' },
      { title: '3D plant tour', description: 'Orbit the whole site, from the intake channels to the storage reservoirs.' },
      { title: 'Pump explorer', description: 'Take apart a centrifugal pump and read what each part does.' },
      { title: 'Recording mode', description: 'A capture script steps the page frame by frame so the LinkedIn videos are smooth on any machine.' },
    ],
    tech: ['Next.js 16', 'React Three Fiber', 'drei', 'postprocessing', 'Blender 4.2 (Python)', 'GLTF + Meshopt', 'Tailwind CSS'],
  },

  validation: {
    label: 'Performance',
    narrative: <p>The first build looked right and ran too slowly, so the second pass was all about speed. A benchmark script measured each change.</p>,
    rowsLabel: 'What changed',
    rows: [
      { title: 'About 1,470 → 370 draw calls per frame', description: 'Static meshes were merged by equipment, material and 80 m cell.' },
      { title: 'Smaller downloads', description: 'Models are gzip-precompressed (the full plant goes from 1.04 MB to 292 KB on the wire) and phones get a lighter 227 KB version.' },
      { title: 'No 1.2 MB lighting file', description: 'A procedural environment replaced the HDR image, and the shadow map redraws at 30 Hz instead of every frame.' },
      { title: 'Text first', description: 'three.js loads separately, so the headline and navigation appear before the 3D does.' },
    ],
  },

  clips: [
    { src: `${MW}/aqueron-tour.mp4`, poster: `${MW}/aqueron-tour.webp`, title: 'Screen recording · the six-stage plant journey' },
    { src: `${MW}/aqueron-pump.mp4`, poster: `${MW}/aqueron-pump.webp`, title: 'Screen recording · the pump explorer' },
  ],

  results: {
    stats: [
      { value: '75%', label: 'Fewer draw calls' },
      { value: '72%', label: 'Smaller plant model' },
      { value: '6', label: 'Stages explained' },
      { value: '9', label: 'Pages' },
    ],
  },

  gallery: [
    { image: `${IMG}/intake.webp`, caption: 'Intake, where bar screens catch debris before pumping' },
    { image: `${IMG}/settling.webp`, caption: 'Settling tanks, where clumped particles sink out' },
    { image: `${IMG}/filtration.webp`, caption: 'Filters of crushed coal, sand and garnet' },
    { image: `${IMG}/membrane.webp`, caption: 'Membranes that hold back salt' },
    { image: `${IMG}/disinfection.webp`, caption: 'UV disinfection, with no added chemicals' },
    { image: `${IMG}/supply.webp`, caption: 'Supply, from storage reservoirs to the town and industrial park' },
    { image: `${IMG}/plant-tour.webp`, caption: 'The free 3D plant tour' },
    { image: `${IMG}/pump.webp`, caption: 'The pump explorer' },
  ],

  next: {
    title: 'ORVANE',
    url: '/work/case-studies/orvane/',
    image: '/images/case-studies/orvane/cover.webp',
  },
};

export default function AqueronPage() {
  return <CaseStudyLayout config={config} />;
}
