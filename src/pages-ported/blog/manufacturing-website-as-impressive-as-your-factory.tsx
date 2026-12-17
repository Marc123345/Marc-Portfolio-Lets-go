"use client";

import NextLink from 'next/link';
import IndustrialArticle, { Figure } from '@/components/IndustrialArticle';

const META = {
  slug: 'manufacturing-website-as-impressive-as-your-factory',
  title: 'Why Your Manufacturing Website Should Be as Impressive as Your Factory',
  description:
    'Most manufacturers look far smaller online than they are. How buyers judge suppliers from a screen, how to show capacity and precision, and where a virtual factory tour fits.',
};

export default function ManufacturingWebsiteFactoryPage() {
  return (
    <IndustrialArticle
      {...META}
      date="December 17, 2026"
      isoDate="2026-12-17T09:00:00+00:00"
      readTime="7 min read"
      image="/images/case-studies/orvane/cover.webp"
      imageAlt="The ORVANE concept site: a 3D factory hall with machining centres, weld cells and a crane, under the headline Built at the scale you need."
      faq={[
        { q: 'What should a manufacturing website show?', a: 'What a buyer would check on a site visit: the machines and their limits, tolerances you can hold, capacity, certifications, the industries you supply and examples of parts or assemblies you have delivered. Real numbers and real photographs beat adjectives.' },
        { q: 'Is a virtual factory tour worth it?', a: 'It makes most sense when your plant is a selling point, your buyers are far away or overseas, and your contracts are large enough that one extra qualified enquiry pays for it. For a small job shop selling locally, good photography and a clear capability list usually do more for less.' },
        { q: 'Does a 3D factory tour slow the website down?', a: 'It does not have to. The ORVANE concept loads its whole factory hall as a 292 KB file, shows text and a still image first, and pauses the 3D when it is off screen.' },
      ]}
      related={[
        { href: '/work/case-studies/orvane/', title: 'ORVANE case study', blurb: 'How the concept factory tour was modelled and built.', image: '/images/case-studies/orvane/weld-cell.webp' },
        { href: '/blog/what-b2b-buyers-need-to-see-before-requesting-a-quote/', title: 'What B2B buyers need to see before requesting a quote', blurb: 'The evidence that turns a visit into a qualified enquiry.', image: '/images/case-studies/orvane/explore.webp' },
      ]}
    >
      <p>
        Walk a buyer around a good factory and the conversation changes. They see the machines, the size of the parts
        moving through the bay, the inspection room, the people. By the time you sit down, they already believe you can
        do the work. Then they go back to the office, open your website, and see a stock photo of a handshake and three
        boxes that say <em>Quality</em>, <em>Precision</em> and <em>Service</em>.
      </p>
      <p>
        That gap is common, and it costs money. This article looks at why it exists, how buyers actually judge a
        manufacturer online, and what a website can do to close it.
      </p>

      <h2>How buyers judge a manufacturer before they call</h2>
      <p>
        Most of the work of choosing a supplier now happens without the supplier in the room. Gartner&rsquo;s research on
        B2B buying found that buyers spend only around 17% of their buying time meeting potential suppliers, and that time
        is split across every supplier they are considering. The rest goes on their own research, internal meetings and
        reading what they can find.
      </p>
      <p>
        For a manufacturer, that research is mostly your website. A procurement lead or engineer is trying to answer a
        handful of practical questions:
      </p>
      <ul>
        <li><strong>Can they make it?</strong> Processes, machine envelopes, materials, part sizes.</li>
        <li><strong>Can they make it to spec?</strong> Tolerances, inspection equipment, certifications.</li>
        <li><strong>Can they make enough of it?</strong> Capacity, shifts, lead times.</li>
        <li><strong>Have they done it before?</strong> Industries, comparable parts, named customers where allowed.</li>
      </ul>
      <p>
        If the site doesn&rsquo;t answer those, the buyer either moves on or sends a request for quotation to everyone on the
        list and lets price decide. Neither is good for a supplier that is actually better.
      </p>

      <h2>Show capacity, precision and expertise as evidence</h2>
      <p>
        The fix starts with content, not technology. Swap adjectives for things a buyer can check:
      </p>
      <ul>
        <li>&ldquo;State-of-the-art machinery&rdquo; becomes a list of machines with their travel, spindle speed and the parts they run.</li>
        <li>&ldquo;High precision&rdquo; becomes the tolerance you hold and the equipment that measures it.</li>
        <li>&ldquo;Large capacity&rdquo; becomes floor area, crane capacity, shifts and typical lead times.</li>
        <li>&ldquo;Experienced team&rdquo; becomes the engineers buyers will speak to, and what they have built.</li>
      </ul>
      <p>
        Pair each claim with a real photograph or a short video from your own floor. Buyers are good at spotting stock
        imagery, and an honest photo of a busy machine shop beats a perfect one of somebody else&rsquo;s.
      </p>

      <Figure src="/images/case-studies/orvane/machining.webp" caption="ORVANE concept · each stop on the tour pairs a machine with the numbers a buyer asks about" />

      <h2>Where a virtual factory tour fits</h2>
      <p>
        Photos show a machine. A tour shows how the whole operation fits together: how big the bay is, where the work
        flows, how far a part travels between machining, welding and inspection. That sense of scale is exactly what is
        lost on most manufacturing sites.
      </p>
      <p>
        To test the idea I built <NextLink href="/work/case-studies/orvane/">ORVANE</NextLink>, a concept site for a
        fictional precision manufacturer. The whole factory hall was modelled in Blender and runs live in the browser.
        Scrolling moves the camera from an aerial view down to the machining line, the robotic weld cell, the crane bay
        and finally a product. Robots weld, spindles turn and parts move down the conveyor while you read.
      </p>
      <p>A few things made it work, and they apply to any tour:</p>
      <ul>
        <li><strong>It follows the order a visit would.</strong> The tour is a guided route with a few stops, not a 3D space the visitor has to figure out alone.</li>
        <li><strong>Each stop carries real information.</strong> Machine specs, tolerances and capacity sit next to the thing they describe.</li>
        <li><strong>There is a free mode for people who want it.</strong> After the guided route, visitors can orbit the hall and open six pinned stations.</li>
        <li><strong>It loads like a normal page.</strong> The full hall is a 292 KB file. Text and a still image appear first, and the 3D fades in when it is ready.</li>
      </ul>
      <p>
        A tour doesn&rsquo;t need to be a perfect digital twin. Buyers aren&rsquo;t auditing your layout to the millimetre.
        They want an honest sense of scale and capability, and a simplified model often communicates that more clearly than
        a photogrammetry scan full of clutter.
      </p>

      <h2>Letting overseas buyers evaluate you remotely</h2>
      <p>
        For international buyers the site visit is expensive, slow and often the last step rather than the first. Many will
        shortlist suppliers they have never seen in person. A website that lets them walk the floor, inspect a product and
        read real specifications gives them most of what a first visit would, without the flight.
      </p>
      <p>
        It also helps the people inside the buyer&rsquo;s business who will never travel. The engineer who found you can
        send a link to their manager, their quality lead and their finance team, and every one of them sees the same
        factory. That is much harder to do with a PDF brochure.
      </p>

      <Figure src="/images/case-studies/orvane/gearbox.webp" caption="ORVANE concept · a gearbox buyers can open up and run before they request a quote" />

      <h2>When it&rsquo;s worth doing</h2>
      <p>A 3D tour is a real investment, so I&rsquo;d be honest about when it pays back. It usually makes sense when:</p>
      <ul>
        <li>Your facility is itself a reason to choose you: size, equipment, cleanliness, automation.</li>
        <li>A meaningful share of buyers are remote or overseas.</li>
        <li>Contract values are high enough that one extra qualified enquiry covers the cost.</li>
        <li>Your sales team spends early calls describing things a visitor could have seen.</li>
      </ul>
      <p>
        If none of those apply, spend the money on photography, a proper capabilities page and clear contact routes first.
        Those make the biggest difference for most manufacturers, and a tour can come later on the same foundations.
      </p>
      <p>
        Either way, the principle is the same. Your website should give a buyer the same impression your factory does
        when they walk through it. You can see the full build in the{' '}
        <NextLink href="/work/case-studies/orvane/">ORVANE case study</NextLink>, or take the live tour at{' '}
        <a href="https://orvane-concept.vercel.app" target="_blank" rel="noopener noreferrer">orvane-concept.vercel.app</a>.
      </p>
    </IndustrialArticle>
  );
}
