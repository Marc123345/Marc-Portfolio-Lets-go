"use client";

import NextLink from 'next/link';
import IndustrialArticle, { Figure } from '@/components/IndustrialArticle';

const META = {
  slug: 'interactive-3d-engineering-companies-sell-complex-solutions',
  title: 'How Interactive 3D Is Changing the Way Engineering Companies Sell Complex Solutions',
  description:
    'Interactive 3D helps engineering firms explain processes and equipment to technical and non-technical buyers. What it does well, what it costs, and when it makes commercial sense.',
};

export default function Interactive3DEngineeringPage() {
  return (
    <IndustrialArticle
      {...META}
      date="December 17, 2026"
      isoDate="2026-12-17T10:00:00+00:00"
      readTime="8 min read"
      image="/images/case-studies/aqueron/cover.webp"
      imageAlt="The AQUERON concept site at dusk: a 3D water treatment plant beside the headline We design and build water treatment plants."
      faq={[
        { q: 'What is interactive 3D on a website?', a: 'A 3D model that runs in the browser and responds to the visitor: scrolling moves the camera, dragging turns a product, clicking a part explains it. It is built with WebGL libraries such as three.js, so nothing needs installing.' },
        { q: 'Do I need CAD files to get a 3D website?', a: 'They help, but they are not required. CAD models usually need simplifying before they are light enough for the web anyway. Equipment and facilities can also be modelled from drawings and photographs.' },
        { q: 'Will 3D work on phones?', a: 'Yes, if it is built for them. The AQUERON concept serves phones a lighter model (227 KB) and loads the 3D only after the text, so the page is readable straight away.' },
      ]}
      related={[
        { href: '/work/case-studies/aqueron/', title: 'AQUERON case study', blurb: 'The plant journey, pump explorer and performance work.', image: '/images/case-studies/aqueron/filtration.webp' },
        { href: '/blog/manufacturing-website-as-impressive-as-your-factory/', title: 'Why your manufacturing website should be as impressive as your factory', blurb: 'Closing the gap between your plant and your website.', image: '/images/case-studies/orvane/cover.webp' },
      ]}
    >
      <p>
        Engineering firms sell things that are hard to picture. A treatment process, a pumping station, a production line,
        a piece of equipment with two hundred parts inside a steel casing. The usual tools for explaining them are a
        diagram, a few site photos and a long first meeting with a slide deck.
      </p>
      <p>
        Interactive 3D is changing that, because it lets the website do some of the explaining. This article covers what
        it does well, the people it helps, and how to tell whether it is worth the investment for your business.
      </p>

      <h2>Making complex processes easier to understand</h2>
      <p>
        Most engineering processes are a sequence. Water comes in, gets treated in stages and goes out. Material arrives,
        gets machined, welded, inspected and shipped. People understand a sequence much more easily when they can follow it
        than when it is described in a paragraph or drawn as boxes and arrows.
      </p>
      <p>
        To test this I built <NextLink href="/work/case-studies/aqueron/">AQUERON</NextLink>, a concept site for a
        fictional water-treatment engineering firm. The homepage follows the water through six stages: intake, settling,
        filtration, membrane treatment, disinfection and supply. As you scroll, the camera moves to each piece of equipment
        and a short panel explains what it does in plain words.
      </p>

      <Figure src="/images/case-studies/aqueron/settling.webp" caption="AQUERON concept · the settling stage, explained on the equipment itself" />

      <p>
        The 3D isn&rsquo;t the explanation. The words are. What the 3D does is put each explanation in the right place, so
        the reader always knows where they are in the process and how one stage leads to the next.
      </p>

      <h2>Interactive equipment demonstrations</h2>
      <p>
        Some products are judged by what is inside them. A buyer comparing pumps, gearboxes or valves wants to see the
        build quality and understand the maintenance, not just look at a painted casing.
      </p>
      <p>
        An interactive model lets them take it apart. In AQUERON&rsquo;s pump explorer the visitor opens an end-suction
        centrifugal pump and reads what each part does. In the <NextLink href="/work/case-studies/orvane/">ORVANE</NextLink>{' '}
        concept a planetary gearbox can be exploded with a slider and run at the press of a button.
      </p>
      <p>Good equipment demos have a few things in common:</p>
      <ul>
        <li><strong>They answer a question buyers really ask.</strong> How is it serviced? What wears out? Why is this design better?</li>
        <li><strong>They are simple to use.</strong> Drag to turn, one control to open, click a part for its name and purpose.</li>
        <li><strong>They stay honest.</strong> If a reading or figure is an example, it says so.</li>
      </ul>

      <Figure src="/images/case-studies/aqueron/pump.webp" caption="AQUERON concept · the pump explorer, opened part by part" />

      <h2>Helping technical and non-technical stakeholders decide</h2>
      <p>
        Large engineering purchases are decided by groups. For a treatment plant that might be a process engineer, an
        operations manager, a finance director and an elected official. They need different things from the same website:
      </p>
      <ul>
        <li>The engineer wants to see that the process is sound and the equipment is right.</li>
        <li>The operations manager wants to know how it is run and maintained.</li>
        <li>The finance director wants to understand what drives the running cost.</li>
        <li>The non-specialist wants to be confident it is safe and that they understand what they are approving.</li>
      </ul>
      <p>
        A shared visual model helps all four at once, because it gives them a common picture to talk about. What took the
        most work on AQUERON wasn&rsquo;t the 3D. It was the copy. It went through two rewrites to remove jargon and explain
        process terms in ordinary language, so that a council member could follow the same page as an engineer without
        either of them feeling talked down to.
      </p>

      <h2>Keeping it fast</h2>
      <p>
        3D that takes ten seconds to load does more harm than good. The first version of AQUERON looked right and ran too
        slowly, so the second pass was entirely about performance:
      </p>
      <ul>
        <li>Static parts of the plant were merged, cutting about 1,470 draw calls per frame to about 370.</li>
        <li>Models are compressed, so the full plant downloads as 292 KB instead of 1.04 MB, and phones get a lighter version.</li>
        <li>A procedural lighting setup replaced a 1.2 MB image file.</li>
        <li>The text and navigation load first, and the 3D arrives behind them.</li>
      </ul>
      <p>
        That work matters as much as the modelling. A buyer who gives up before the page loads never sees any of it.
      </p>

      <h2>When investing in 3D makes commercial sense</h2>
      <p>Interactive 3D is worth considering when most of these are true:</p>
      <ul>
        <li>Your product or process is genuinely hard to explain with photos and text.</li>
        <li>Your buyers include people without a technical background.</li>
        <li>Deals are large and involve several decision-makers.</li>
        <li>Your team repeats the same explanation in every first meeting.</li>
        <li>The model can be reused: on the website, in proposals, at trade shows and in training.</li>
      </ul>
      <p>
        It is probably not worth it when the product is simple, buyers already understand it, or the decision is mostly
        about price and delivery. In those cases clear pages, good photography and fast quoting will do more.
      </p>
      <p>
        If you want to see how the approach works in practice, read the{' '}
        <NextLink href="/work/case-studies/aqueron/">AQUERON case study</NextLink> or explore the live site at{' '}
        <a href="https://aqueron.vercel.app" target="_blank" rel="noopener noreferrer">aqueron.vercel.app</a>.
      </p>
    </IndustrialArticle>
  );
}
