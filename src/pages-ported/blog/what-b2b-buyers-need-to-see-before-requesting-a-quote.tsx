"use client";

import NextLink from 'next/link';
import IndustrialArticle, { Figure } from '@/components/IndustrialArticle';

const META = {
  slug: 'what-b2b-buyers-need-to-see-before-requesting-a-quote',
  title: 'What B2B Buyers Need to See on Your Website Before Requesting a Quote',
  description:
    'For CEOs, managing directors and sales directors: how B2B buyers decide, the technical evidence that builds credibility, and how to design a website that brings in better-qualified enquiries.',
};

export default function B2BBuyersBeforeQuotePage() {
  return (
    <IndustrialArticle
      {...META}
      date="December 17, 2026"
      isoDate="2026-12-17T11:00:00+00:00"
      readTime="8 min read"
      image="/images/case-studies/orvane/explore.webp"
      imageAlt="The ORVANE concept in explore mode: an aerial view of a factory hall with pinned stations for machining, welding, the crane, inspection and the metrology lab."
      faq={[
        { q: 'What makes a B2B website credible?', a: 'Specific, checkable evidence: real equipment and capacity, tolerances and certifications, comparable projects, named people, and clear information about how you work. Generic claims and stock photography do the opposite.' },
        { q: 'How can a website produce better-qualified leads?', a: 'By answering the qualifying questions before the enquiry. When buyers can see what you do, who you do it for and how the process works, the ones who are a poor fit leave and the ones who contact you arrive informed.' },
        { q: 'Should we publish prices on a B2B website?', a: 'Often not exact prices, but ranges, minimum order quantities, typical lead times or the factors that drive cost help buyers decide whether to enquire. Even a rough guide removes a lot of uncertainty.' },
      ]}
      related={[
        { href: '/work/case-studies/orvane/', title: 'ORVANE case study', blurb: 'A manufacturer that lets buyers walk the floor.', image: '/images/case-studies/orvane/machining.webp' },
        { href: '/work/case-studies/aqueron/', title: 'AQUERON case study', blurb: 'An engineering process explained in plain words.', image: '/images/case-studies/aqueron/membrane.webp' },
      ]}
    >
      <p>
        This one is for the people who sign off on the website rather than build it: CEOs, managing directors and sales
        directors at industrial and engineering companies. The question is simple. When a serious buyer lands on your site,
        what do they need to see before they are willing to ask for a quote?
      </p>
      <p>
        I&rsquo;ll use two concept projects of mine as examples throughout:{' '}
        <NextLink href="/work/case-studies/orvane/">ORVANE</NextLink>, a fictional precision manufacturer, and{' '}
        <NextLink href="/work/case-studies/aqueron/">AQUERON</NextLink>, a fictional water-treatment engineering firm.
      </p>

      <h2>Understand how the buyer decides</h2>
      <p>
        By the time a B2B buyer contacts you, much of the decision has already been made. Gartner&rsquo;s research found
        that buyers spend only around 17% of their buying time meeting potential suppliers, shared across every supplier
        they are looking at. Most of the rest is independent research and internal discussion.
      </p>
      <p>That research usually happens in three rounds:</p>
      <ol>
        <li><strong>Can they do it?</strong> A quick scan to decide whether you belong on the list at all.</li>
        <li><strong>Can they do it well, for us?</strong> A closer look at evidence, often by more than one person.</li>
        <li><strong>Is it safe to talk to them?</strong> Who will we deal with, what happens next, and is this worth our time?</li>
      </ol>
      <p>
        Your website has to work for all three rounds, and often for people who weren&rsquo;t on the original search,
        because the link gets forwarded internally.
      </p>

      <h2>Build credibility with technical evidence</h2>
      <p>
        Industrial buyers are sceptical for good reason. They have read &ldquo;world-class&rdquo; and &ldquo;cutting
        edge&rdquo; on every supplier site. What persuades them is evidence they can check:
      </p>
      <ul>
        <li><strong>Equipment and capacity.</strong> What you run, its limits, how many shifts, typical lead times.</li>
        <li><strong>Quality.</strong> The tolerances you hold, how you measure them, certifications and audit history.</li>
        <li><strong>Comparable work.</strong> Projects or parts close to what the buyer needs, with enough detail to be useful.</li>
        <li><strong>People.</strong> The engineers and project leads the buyer will actually work with.</li>
      </ul>
      <p>
        ORVANE puts this evidence on the equipment itself. Each station in the factory tour carries the specifications a
        buyer would ask about on a visit: machine travel, spindle speed, tolerance, crane capacity, inspection accuracy.
        The numbers in the concept are invented, but the structure is the point. Evidence is shown in context, next to
        the thing it describes.
      </p>

      <Figure src="/images/case-studies/orvane/slewing-ring.webp" caption="ORVANE concept · a large assembly shown at scale, with its measurements alongside" />

      <h2>Remove uncertainty before the first sales conversation</h2>
      <p>
        Buyers hesitate to make contact when they don&rsquo;t know what will happen next. A few pages remove most of that
        doubt:
      </p>
      <ul>
        <li>A plain explanation of how a project runs, from enquiry to delivery.</li>
        <li>What information you need to quote, and how long a quote takes.</li>
        <li>Rough guidance on cost: ranges, minimums, or the factors that drive price.</li>
        <li>Who they will speak to, with names and photos.</li>
      </ul>
      <p>
        For complex products, uncertainty is often about understanding rather than process. AQUERON&rsquo;s six-stage
        plant journey exists for exactly that reason. A finance director or council member can follow how the plant works
        before the first meeting, so that meeting can start with their questions instead of an introduction.
      </p>

      <Figure src="/images/case-studies/aqueron/filtration.webp" caption="AQUERON concept · each treatment stage explained in plain words" />

      <h2>Design for better-qualified enquiries</h2>
      <p>
        More enquiries are not always better. Every unqualified request costs your sales team time. A website designed
        around qualification brings in fewer poor fits and more buyers who already understand what you offer.
      </p>
      <p>A few design decisions make the difference:</p>
      <ul>
        <li><strong>Say who you are for.</strong> Industries, project sizes, volumes. Buyers who don&rsquo;t fit will self-select out.</li>
        <li><strong>Ask useful questions in the form.</strong> Material, quantity, timeline and a file upload are worth more than a phone number alone.</li>
        <li><strong>Offer more than one way in.</strong> A quote request for buyers who are ready, and a call or a walkthrough for those who aren&rsquo;t yet.</li>
        <li><strong>Keep it fast.</strong> Every piece of evidence is wasted if the page is slow on a site-office laptop or a phone.</li>
      </ul>

      <h2>Turn existing expertise into content</h2>
      <p>
        Most industrial companies already have the material for an excellent website. It is just in the wrong places: CAD
        models in engineering, inspection reports in quality, project photos on someone&rsquo;s phone, and the best
        explanations of the product in the heads of the people who answer customer calls.
      </p>
      <p>Some of it converts directly:</p>
      <ul>
        <li><strong>CAD models</strong> become interactive product views, as with the ORVANE gearbox and the AQUERON pump.</li>
        <li><strong>Site layouts</strong> become factory or plant tours.</li>
        <li><strong>Common questions from sales calls</strong> become FAQ answers and process explanations.</li>
        <li><strong>Finished projects</strong> become short case studies with real numbers.</li>
      </ul>
      <p>
        None of this requires inventing anything. It means taking what your business already knows and putting it where
        buyers do their research. When a website does that well, the first call becomes a conversation about the buyer&rsquo;s
        project, and that is a much better place to start.
      </p>
    </IndustrialArticle>
  );
}
