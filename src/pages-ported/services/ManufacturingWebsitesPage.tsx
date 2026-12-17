"use client";

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERIF,
  ChapterMarker,
  ServiceMasthead,
  EditorialSection,
  DeliverableRow,
  WorkRow,
  ServiceNavigator,
} from '@/components/ServiceEditorial';
import { reviews, clientInfo } from '@/data/testimonials';
import SilkCanvas from '@/components/SilkCanvas';
import { ScrollSpiral, SpinBadge, FloatPill } from '@/components/MotionAccents';

const FactoryHero = dynamic(() => import('@/components/FactoryHero'), { ssr: false });

const A = '/images/manufacturing-websites';
const ORVANE_URL = 'https://orvane-concept.vercel.app';
const AQUERON_URL = 'https://aqueron.vercel.app';
const JOTFORM_ID = '263502877779070';
const EMAIL = 'marcf@marcfriedmanwebdesign.com';

/** The same profiles the site's schema already lists (sameAs). */
const RECOGNITION = [
  { label: 'Reviews on Clutch', href: 'https://clutch.co/profile/marc-friedman-design-agency' },
  { label: 'DesignRush profile', href: 'https://www.designrush.com/agency/profile/marc-friedman-design-agency' },
  { label: 'Awwwards profile', href: 'https://www.awwwards.com/marc-friedman/' },
  { label: 'CSS Design Awards', href: 'https://www.cssdesignawards.com/sites/marc-friedman-web-design-agency/49357/' },
];

const TESTIMONIALS = ['Omar Turner', 'Bradley Thompson', 'Darren Youngleson']
  .map((name) => {
    const r = reviews.find((x) => x.name === name);
    return r ? { name, text: r.content, role: clientInfo[name]?.role ?? '', image: clientInfo[name]?.image ?? '' } : null;
  })
  .filter(Boolean) as { name: string; text: string; role: string; image: string }[];

/** 0..1 progress of a tall section scrolling past a pinned child. */
function useStickyProgress(ref: React.RefObject<HTMLElement | null>, onChange: (p: number) => void) {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      onChange(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ref, onChange]);
}

/** Muted loop that plays only while on screen, never for reduced-motion users. */
function LoopVideo({ src, poster, label, className = '' }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className={`block w-full h-auto bg-[#0b0c0e] ${className}`} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}

/** Silk background that stays on screen through a pinned (tall) section instead of stretching over it. */
function StickySilk({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className="sticky top-0 h-screen w-full">
      <SilkCanvas className={className} flip={flip} />
    </div>
  );
}

/** Soft accent glow placed behind a framed visual, as on the About page portrait. */
function Glow({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`absolute rounded-full bg-[#A3D1FF]/20 blur-[80px] pointer-events-none ${className}`} />;
}

const DEPTH = 'shadow-[30px_40px_70px_-20px_rgba(0,0,0,0.85)]';

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="border-t border-white/10">
      {items.map((x) => (
        <li key={x} className="py-4 border-b border-white/10 text-white/85 text-lg">{x}</li>
      ))}
    </ul>
  );
}

/* ---------------- 01 · The problem: an ordinary site wiped away by an immersive one ---------------- */
function ProblemCompare() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useStickyProgress(wrap, setP);
  const reveal = Math.min(1, Math.max(0, (p - 0.15) / 0.6));

  return (
    <div ref={wrap} className="relative lg:h-[200vh]">
      <div className="lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:items-center">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-center w-full">
          <div>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-10">
              Walk a buyer through your plant and the conversation changes. Send them to your website and most of
              that is lost. The gap between what a company has built and what its website shows is usually wide:
            </p>
            <Ticks items={['Millions invested in machinery and infrastructure.', 'Decades of engineering expertise.', 'World-class manufacturing capabilities.']} />
            <p className="py-4 border-b border-white/10 text-[#A3D1FF] text-lg">A website that communicates very little of it.</p>
          </div>

          <figure className="m-0 relative">
            <div className="hidden lg:block relative" style={{ perspective: 1400 }}>
              <Glow className="inset-[12%]" />
              <div
                className={`relative aspect-video overflow-hidden border border-white/10 bg-white ${DEPTH}`}
                style={{ transform: `rotateY(${-14 * (1 - reveal)}deg) rotateX(${5 * (1 - reveal)}deg)`, transformOrigin: '30% 50%' }}
              >
                <OrdinarySite />
                <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${(1 - reveal) * 100}%)` }}>
                  <span className="absolute inset-y-0 left-0 w-[2px] bg-[#A3D1FF] z-10" />
                  <LoopVideo src={`${A}/orvane-tour.mp4`} poster={`${A}/orvane-tour.webp`} className="!h-full object-cover" label="ORVANE concept site: a scroll-driven tour of a factory hall" />
                </div>
              </div>
              <FloatPill className="absolute -left-6 -top-5 z-10" tilt={-10}>{reveal < 0.5 ? 'Before' : 'After'}</FloatPill>
            </div>
            {/* phones and tablets: both states, stacked, nothing moving on scroll */}
            <div className="lg:hidden space-y-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-white"><OrdinarySite /></div>
              <LoopVideo src={`${A}/orvane-tour.mp4`} poster={`${A}/orvane-tour.webp`} label="ORVANE concept site: a scroll-driven tour of a factory hall" />
            </div>
            <figcaption className="mt-4 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/50">
              <span className="hidden lg:inline">{reveal < 0.5 ? 'The usual manufacturer’s website' : 'The same kind of business, shown properly · ORVANE concept'}</span>
              <span className="lg:hidden">The usual manufacturer’s website, then the ORVANE concept</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

/** A deliberately ordinary industrial homepage, drawn in HTML. */
function OrdinarySite() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[#f4f4f4] text-[#333]" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 'clamp(7px, 0.95vw, 13px)' }}>
      <div className="flex items-center gap-[2.2em] px-[2.4em] py-[1.4em] bg-white border-b border-[#ddd] text-[#555]">
        <span className="mr-auto font-bold tracking-[.1em] text-[#1d4e89]">LOGO</span>
        <span>Home</span><span>About Us</span><span>Services</span><span>Contact</span>
      </div>
      <div className="grid grid-cols-2 gap-[2.4em] px-[2.4em] py-[2.6em] items-center">
        <div className="aspect-[4/3] bg-[#cfd3d8]" />
        <div>
          <p className="!m-0 !mb-[.6em] font-bold text-[#1d4e89] leading-tight" style={{ fontSize: '2em', fontFamily: 'inherit' }}>Quality engineering solutions since 1987</p>
          <p className="!m-0 !mb-[1.4em] leading-normal !text-[#333]" style={{ fontSize: '1em', fontFamily: 'inherit' }}>We are a leading provider of precision manufacturing services to a wide range of industries.</p>
          <span className="inline-block bg-[#1d4e89] text-white px-[1.4em] py-[.7em]">Contact us</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[1.4em] px-[2.4em]">
        {['Quality', 'Precision', 'Service'].map((x) => <span key={x} className="bg-white border border-[#ddd] py-[2em] text-center font-bold text-[#1d4e89]">{x}</span>)}
      </div>
    </div>
  );
}

/* ---------------- 02 · ORVANE: the live 3D hall ---------------- */
function OrvaneLive() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const onChange = useCallback((v: number) => { progress.current = v; }, []);
  useStickyProgress(wrap, onChange);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <div ref={wrap} className="relative lg:h-[180vh]">
      <div className="lg:sticky lg:top-24 relative h-[70svh] lg:h-[calc(100vh-9rem)]">
      <Glow className="inset-[10%] hidden lg:block" />
      <FloatPill className="hidden lg:block absolute -left-5 top-8 z-20" tilt={-10}>Live 3D · running now</FloatPill>
      <div className="hidden lg:block absolute -right-6 -bottom-8 z-20">
        <SpinBadge text="EXPLORE ORVANE • LIVE CONCEPT • " href={ORVANE_URL} label="Explore the ORVANE concept site" size={112} />
      </div>
      <div className={`relative h-full overflow-hidden bg-[#0a0a0a] border border-white/10 ${DEPTH}`}>
        <img src={`${A}/cap-facility.webp`} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-80" />
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <FactoryHero progressRef={progress} onReady={onReady} />
        </div>
        <div className="absolute left-6 lg:left-12 bottom-6 right-6 flex flex-wrap justify-between gap-3 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/60 pointer-events-none">
          <span>Live render · ORVANE factory hall</span>
          <span className="hidden lg:inline pr-28">Scroll to fly in</span>
        </div>
      </div>
      </div>
    </div>
  );
}

function ExperienceText({ points, purpose, href, name }: { points: string[]; purpose: string; href: string; name: string }) {
  return (
    <div className="grid lg:grid-cols-[7fr_5fr] gap-12 lg:gap-20 mt-16">
      <div>
        <Ticks items={points} />
      </div>
      <div>
        <p className="text-white/70 text-lg leading-relaxed mb-8">
          <span className="text-white">Commercial purpose.</span> {purpose}
        </p>
        <p className="text-white/50 text-sm leading-relaxed mb-10 border-l border-[#A3D1FF]/60 pl-4">
          Independent concept study. The company, its equipment and its figures are fictional.
        </p>
        <a href={href} target="_blank" rel="noopener noreferrer" className="ui-btn ui-btn-primary group">
          Explore {name}
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
        <Link href={`/work/case-studies/${name.toLowerCase()}/`} className="ui-btn ui-btn-secondary ml-3">
          Read the case study
        </Link>
      </div>
    </div>
  );
}

/* ---------------- 04 · Business value ---------------- */
const CAPABILITIES = [
  { cap: 'Virtual facility tours', value: 'Demonstrate operational scale', img: `${A}/cap-facility.webp`, alt: 'ORVANE factory hall render, cut away to show the machining line, weld cell and crane bay',
    text: 'A buyer moves through your site at their own pace: the machining line, the weld cells, the stores. Scale is obvious in a way a photo gallery never manages.' },
  { cap: 'Interactive products', value: 'Simplify complex buying decisions', img: `${A}/cap-product.webp`, alt: 'ORVANE planetary gearbox, exploded into its parts',
    text: 'Exploded views and part-by-part specs let an engineer check what matters to them before asking for a quote.' },
  { cap: 'Process visualisation', value: 'Communicate technical expertise', img: `${A}/cap-process.webp`, alt: 'AQUERON filtration stage: four pressure vessels on a steel platform',
    text: 'A multi-stage process explained one step at a time, in the order it actually happens, with the equipment in view.' },
  { cap: 'Digital product catalogues', value: 'Support product selection', img: `${A}/cap-catalogue.webp`, alt: 'AQUERON centrifugal pump and motor on a skid',
    text: 'Products a visitor can turn, compare and filter by the specifications they search on, with drawings and datasheets one click away.' },
  { cap: 'Interactive case studies', value: 'Establish credibility', img: `${A}/cap-case-study.webp`, alt: 'ORVANE slewing-ring cell with a project information card',
    text: 'Past work shown on the equipment that did it: the part, the tolerance, the lead time, the client’s problem and how it was solved.' },
  { cap: 'Intelligent quotation journeys', value: 'Generate better-qualified enquiries', img: '', alt: '',
    text: 'A few well-chosen questions route each enquiry to the right person with the details they need, so the first reply can be a useful one.' },
];

function QuoteDemo() {
  const steps = [
    { q: 'What do you need?', a: ['Machined parts', 'Fabrication', 'Assembly'] },
    { q: 'Roughly how many?', a: ['1–10', '10–500', '500+'] },
    { q: 'When do you need them?', a: ['This month', 'This quarter', 'Planning ahead'] },
  ];
  const [picks, setPicks] = useState<string[]>([]);
  const step = steps[picks.length];
  const team = picks[0] === 'Assembly' ? 'assembly' : picks[0] === 'Fabrication' ? 'fabrication' : 'machining';
  return (
    <div className="ui-card p-8 md:p-10 aspect-[16/10] flex flex-col justify-center" aria-live="polite">
      <p className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/50 mb-5">Example quotation journey · try it</p>
      {step ? (
        <>
          <p className="text-white text-2xl md:text-3xl mb-6" style={{ fontFamily: SERIF }}>{step.q}</p>
          <div className="flex flex-wrap gap-3">
            {step.a.map((a) => <button key={a} type="button" className="ui-btn ui-btn-secondary ui-btn-sm" onClick={() => setPicks([...picks, a])}>{a}</button>)}
          </div>
          <p className="mt-5 text-white/40 text-sm">Step {picks.length + 1} of {steps.length}</p>
        </>
      ) : (
        <>
          <p className="text-white text-2xl md:text-3xl mb-3" style={{ fontFamily: SERIF }}>Sent to the {team} team.</p>
          <p className="text-white/60 mb-6">
            {picks.join(' · ')}. {picks[1] === '500+' ? 'Flagged as a production-volume enquiry.' : picks[1] === '1–10' ? 'Flagged as prototype or one-off work.' : 'Flagged as a batch enquiry.'}
          </p>
          <button type="button" className="self-start text-[#A3D1FF] border-b border-[#A3D1FF]/50 hover:border-[#A3D1FF] text-sm" onClick={() => setPicks([])}>Start again</button>
        </>
      )}
    </div>
  );
}

function Capabilities() {
  const [active, setActive] = useState(0);
  const c = CAPABILITIES[active];
  return (
    <>
      <div className="hidden lg:grid grid-cols-[5fr_7fr] gap-20">
        <div role="tablist" aria-label="Capabilities" aria-orientation="vertical" className="border-t border-white/10">
          {CAPABILITIES.map((x, i) => (
            <button
              key={x.cap} role="tab" id={`cap-tab-${i}`} aria-selected={i === active} aria-controls="cap-panel" tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  const n = (i + (e.key === 'ArrowDown' ? 1 : CAPABILITIES.length - 1)) % CAPABILITIES.length;
                  setActive(n); document.getElementById(`cap-tab-${n}`)?.focus();
                }
              }}
              className={`group w-full text-left grid grid-cols-[48px_1fr] gap-4 py-6 border-b border-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A3D1FF] ${i === active ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
            >
              <span className={`font-mono text-sm tracking-[0.2em] pt-1 ${i === active ? 'text-[#A3D1FF]' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block text-2xl leading-tight" style={{ fontFamily: SERIF, fontWeight: 500 }}>{x.cap}</span>
                <span className={`block mt-1 text-sm ${i === active ? 'text-[#A3D1FF]' : ''}`}>{x.value}</span>
              </span>
            </button>
          ))}
        </div>
        <div id="cap-panel" role="tabpanel" aria-labelledby={`cap-tab-${active}`} className="sticky top-28 self-start">
          <div className="relative">
            <Glow className="inset-[12%]" />
            {c.img
              ? <img key={c.img} src={c.img} alt={c.alt} className={`relative block w-full h-auto bg-[#0b0c0e] border border-white/10 ${DEPTH}`} loading="lazy" />
              : <div className={`relative ${DEPTH}`}><QuoteDemo /></div>}
          </div>
          <p className="text-white text-3xl mt-8 mb-4" style={{ fontFamily: SERIF }}>{c.value}.</p>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl">{c.text}</p>
        </div>
      </div>

      {/* below desktop: everything visible, nothing to discover by hovering */}
      <div className="lg:hidden space-y-16">
        {CAPABILITIES.map((x, i) => (
          <article key={x.cap}>
            {x.img ? <img src={x.img} alt={x.alt} className="block w-full h-auto mb-6 bg-[#0b0c0e]" loading="lazy" /> : <div className="mb-6"><QuoteDemo /></div>}
            <p className="font-mono text-xs tracking-[0.2em] text-[#A3D1FF] mb-2">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="text-white text-2xl mb-1" style={{ fontFamily: SERIF, fontWeight: 500 }}>{x.cap}</h3>
            <p className="text-[#A3D1FF] mb-3">{x.value}</p>
            <p className="text-white/70 leading-relaxed">{x.text}</p>
          </article>
        ))}
      </div>
    </>
  );
}

/* ---------------- 05 · Offering: horizontal timeline ---------------- */
const STAGES = [
  { t: 'Business discovery and digital strategy', d: 'Calls with the people who run the business, a look at how buyers find and judge you today, and an agreed answer to who the site is for.' },
  { t: 'Brand positioning and messaging', d: 'What you say about yourselves, in words an engineer and a procurement manager both trust.' },
  { t: 'UX/UI design', d: 'Page structure and screens designed around the questions buyers ask on a site visit.' },
  { t: '3D modelling and animation', d: 'Machines, products and facilities modelled in Blender from your CAD, drawings or photos, then made light enough to load in a browser.' },
  { t: 'Custom website development', d: 'Built by hand in Next.js and three.js, without a page builder or template, and tested on slow connections and older phones.' },
  { t: 'SEO and conversion optimisation', d: 'Technical SEO, the pages your buyers search for, and enquiry forms that collect what your sales team needs.' },
  { t: 'Hosting, maintenance and ongoing support', d: 'Fast hosting, updates, and new products and case studies added as the business changes.' },
];

function Timeline() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  const [shift, setShift] = useState(0);
  useStickyProgress(wrap, setP);
  useEffect(() => {
    const measure = () => { const t = track.current; if (t) setShift(Math.max(0, t.scrollWidth - t.clientWidth)); };
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, []);
  const active = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
  const goTo = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (el.offsetHeight - innerHeight) * ((i + 0.5) / STAGES.length), behavior: 'smooth' });
  };

  return (
    <>
      <div ref={wrap} className="hidden lg:block relative" style={{ height: `calc(${STAGES.length} * 50vh + 100vh)` }}>
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="relative h-px bg-white/10 mb-4">
            <span className="absolute inset-0 bg-[#A3D1FF] origin-left" style={{ transform: `scaleX(${p})` }} />
          </div>
          <div className="flex gap-1 mb-12">
            {STAGES.map((s, i) => (
              <button key={s.t} type="button" onClick={() => goTo(i)} aria-label={`Go to stage ${i + 1}: ${s.t}`}
                className={`font-mono text-xs tracking-[0.2em] py-2 pr-3 min-w-[44px] text-left transition-colors ${i === active ? 'text-[#A3D1FF]' : 'text-white/40 hover:text-white/70'}`}>
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <ol ref={track} className="flex gap-6 pt-4 pb-16 will-change-transform" style={{ transform: `translate3d(${-shift * p}px,0,0)` }}>
            {STAGES.map((s, i) => (
              <li key={s.t} className={`ui-card shrink-0 w-[min(400px,30vw)] p-8 transition-[background-color,border-color,transform,box-shadow] duration-500 ${i === active ? `!bg-[#1a1a1a] !border-[#A3D1FF]/40 -translate-y-3 ${DEPTH}` : ''}`}>
                <span className={`block font-mono text-sm tracking-[0.2em] mb-10 ${i === active ? 'text-[#A3D1FF]' : 'text-white/40'}`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-white text-2xl leading-tight mb-4" style={{ fontFamily: SERIF, fontWeight: 500 }}>{s.t}</h3>
                <p className="text-white/60 leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="lg:hidden border-t border-white/10">
        {STAGES.map((s, i) => (
          <DeliverableRow key={s.t} number={String(i + 1).padStart(2, '0')} title={s.t} description={s.d} />
        ))}
      </div>
    </>
  );
}

/* ---------------- Closing: the enquiry form ---------------- */
function EnquiryForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const full = String(fd.get('name') || '').trim();
    const [first, ...rest] = full.split(/\s+/);
    const body = new FormData();
    body.set('formID', JOTFORM_ID);
    body.set('simple_spc', `${JOTFORM_ID}-${JOTFORM_ID}`);
    body.set('q2_q2_fullname0[first]', first || full);
    body.set('q2_q2_fullname0[last]', rest.join(' '));
    body.set('q3_q3_textbox1', String(fd.get('company') || ''));
    body.set('q4_q4_textbox2', String(fd.get('website') || ''));
    body.set('q5_q5_email3', String(fd.get('email') || ''));
    body.set('q6_q6_textarea4', String(fd.get('hardest') || ''));
    setState('sending');
    try {
      await fetch(`https://submit.jotform.com/submit/${JOTFORM_ID}`, { method: 'POST', body, mode: 'no-cors' });
      setState('sent');
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'generate_lead', { form: 'manufacturing_websites' });
    } catch {
      setState('error');
    }
  };

  const field = 'w-full bg-white/[0.04] border border-white/10 text-white placeholder-white/30 px-4 py-4 focus:outline-none focus:border-[#A3D1FF] transition-colors';
  const label = 'flex flex-col gap-2 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/60';

  if (state === 'sent') {
    return (
      <div className="ui-card p-10" role="status">
        <p className="text-white text-3xl mb-3" style={{ fontFamily: SERIF }}>Thank you.</p>
        <p className="text-white/70">I&apos;ll read this properly and reply within one working day.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid md:grid-cols-2 gap-6">
        <label className={label}>Name<input name="name" autoComplete="name" required className={`${field} normal-case tracking-normal font-sans text-base`} /></label>
        <label className={label}>Company<input name="company" autoComplete="organization" required className={`${field} normal-case tracking-normal font-sans text-base`} /></label>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <label className={label}>Website<input name="website" inputMode="url" placeholder="yourcompany.com" autoComplete="url" className={`${field} normal-case tracking-normal font-sans text-base`} /></label>
        <label className={label}>Work email<input name="email" type="email" autoComplete="email" required className={`${field} normal-case tracking-normal font-sans text-base`} /></label>
      </div>
      <label className={label}>
        What&apos;s the hardest thing about your business to explain online?
        <textarea name="hardest" rows={4} required className={`${field} normal-case tracking-normal font-sans text-base resize-y min-h-[128px]`} />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" disabled={state === 'sending'} className="ui-btn ui-btn-primary ui-btn-lg group">
          {state === 'sending' ? 'Sending…' : 'Start a conversation'}
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
        <a href={`mailto:${EMAIL}`} className="text-white/60 hover:text-[#A3D1FF] text-sm border-b border-white/20 hover:border-[#A3D1FF] pb-0.5 transition-colors">Or email {EMAIL}</a>
      </div>
      {state === 'error' && <p className="text-red-300" role="alert">That didn&apos;t send. Please email me at {EMAIL}.</p>}
    </form>
  );
}

export default function ManufacturingWebsitesPage() {
  return (
    <>
      <ServiceMasthead
        kicker="Service · Websites for Manufacturers"
        title="Your website should reflect"
        italicWord="the scale of your business."
        volumeNumber="13"
        tagline={
          <>
            I help manufacturing and engineering companies communicate the value of what they build through
            immersive websites, interactive 3D experiences and digital strategy.
          </>
        }
        meta={['Manufacturing · Engineering · Infrastructure', 'Blender + three.js', 'Concept work: ORVANE · AQUERON']}
        imageSrc={`${A}/cap-facility.webp`}
      />

      <EditorialSection chapter="01" label="The problem" title="Some businesses need to be seen" italicTitle="to be understood."
        decor={<><StickySilk className="opacity-50" /><ScrollSpiral className="absolute top-10 -right-16 hidden xl:block opacity-70" size={260} /></>}>
        <ProblemCompare />
      </EditorialSection>

      <EditorialSection
        chapter="02"
        label="Featured · ORVANE · Manufacturing and industrial engineering"
        title="What if every prospective customer could"
        italicTitle="visit your factory?"
        bg="bg-[#0a0a0a]"
        decor={<ScrollSpiral className="absolute -top-16 -left-14 hidden xl:block opacity-70" size={240} turn={-180} />}
      >
        <OrvaneLive />
        <ExperienceText
          name="ORVANE"
          href={ORVANE_URL}
          points={['Interactive factory walkthrough.', 'Operating machinery and robotics.', 'Exploded product views.', 'Technical specifications.', 'Interactive manufacturing capabilities.']}
          purpose="Help international buyers evaluate manufacturing capabilities before arranging a site visit."
        />
      </EditorialSection>

      <EditorialSection
        chapter="03"
        label="Featured · AQUERON · Water engineering and infrastructure"
        title="What if a complex engineering process could"
        italicTitle="explain itself?"
        decor={<><SilkCanvas flip className="opacity-60" /><ScrollSpiral className="absolute top-12 -right-14 hidden xl:block opacity-80" size={280} /></>}
      >
        <div className="relative" style={{ perspective: 1600 }}>
          <Glow className="inset-[10%]" />
          <div className={`relative lg:[transform:rotateX(4deg)] lg:hover:[transform:rotateX(0deg)] transition-transform duration-700 origin-bottom ${DEPTH}`}>
            <LoopVideo src={`${A}/aqueron-tour.mp4`} poster={`${A}/aqueron-tour.webp`} className="border border-white/10"
              label="Screen recording of the AQUERON concept site: intake, settling, filtration, membrane and disinfection stages" />
          </div>
          <FloatPill className="hidden lg:block absolute -left-5 -top-5 z-10" tilt={-10}>Process, step by step</FloatPill>
          <div className="hidden lg:block absolute -right-6 -bottom-8 z-10">
            <SpinBadge text="EXPLORE AQUERON • LIVE CONCEPT • " href={AQUERON_URL} label="Explore the AQUERON concept site" size={112} />
          </div>
        </div>
        <ExperienceText
          name="AQUERON"
          href={AQUERON_URL}
          points={['Water treatment process visualisation.', 'Interactive 3D infrastructure.', 'Underground piping and cross-sections.', 'Exploded equipment demonstrations.', 'Maintenance and operational information.']}
          purpose="Help technical decision-makers understand engineering solutions before their first meeting."
        />
      </EditorialSection>

      <EditorialSection
        chapter="04"
        label="The business value"
        title="What could your customers understand"
        italicTitle="before they ever speak to you?"
        bg="bg-[#0a0a0a]"
        decor={<><SilkCanvas className="opacity-40" /><ScrollSpiral className="absolute -bottom-16 -left-14 hidden xl:block opacity-70" size={240} turn={-180} /></>}
      >
        <Capabilities />
      </EditorialSection>

      <EditorialSection
        chapter="05"
        label="The complete offering"
        title="From understanding your business"
        italicTitle="to launching your website."
        decor={<StickySilk flip className="opacity-60" />}
      >
        <Timeline />
      </EditorialSection>

      <EditorialSection chapter="06" label="Proof" title="Experience" italicTitle="you can trust." bg="bg-[#0a0a0a]"
        decor={<><SilkCanvas className="opacity-40" /><ScrollSpiral className="absolute -top-16 -right-12 hidden xl:block opacity-80" size={260} /></>}>
        <WorkRow
          items={[
            {
              href: '/work/case-studies/ask-africa/',
              title: 'Ask Africa',
              blurb: 'Decades of research made easy to explore by industry, country and methodology, for enterprise clients who expect rigour.',
              image: 'https://ik.imagekit.io/qcvroy8xpd/Ask-Africa-Homepage-Image-Only.jpg?tr=w-1200',
              tags: ['Research · Consultancy', 'Custom build'],
            },
            {
              href: '/work/case-studies/untapped-africa/',
              title: 'Untapped Africa',
              blurb: 'A mission-first platform for a clean-water organisation working across 8 African countries.',
              image: '/images/case-studies/untapped-africa.jpg',
              tags: ['Infrastructure · Impact', 'Next.js'],
            },
          ]}
        />
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className={`ui-card p-8 m-0 flex flex-col transition-transform duration-500 hover:-translate-y-2 ${DEPTH}`}>
              <blockquote className="text-white/85 leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-3 pt-6 mt-8 border-t border-white/10">
                {t.image && <img src={t.image} alt="" className="w-10 h-10 rounded-full object-cover bg-white/5" loading="lazy" />}
                <span>
                  <span className="block text-white text-sm font-semibold">{t.name}</span>
                  <span className="block text-[#A3D1FF]/80 text-xs">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 mt-16 pt-8 border-t border-white/10">
          {RECOGNITION.map((r) => (
            <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/60 hover:text-[#A3D1FF] transition-colors">
              {r.label}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ))}
        </div>
      </EditorialSection>

      <EditorialSection chapter="07" label="About Marc" title="I like working with people" italicTitle="who build things."
        decor={<><SilkCanvas flip className="opacity-50" /><ScrollSpiral className="absolute -top-16 -right-12 hidden xl:block opacity-70" size={240} turn={-180} /></>}>
        <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-center">
          <div className="relative mx-auto lg:mx-0 w-full max-w-[380px] lg:max-w-[420px]" style={{ perspective: 1400 }}>
            <div className="relative lg:[transform:rotateY(-8deg)]">
              <div className="absolute inset-[8%] rounded-full bg-[#A3D1FF]/25 blur-[60px]" />
              <div className={`relative overflow-hidden bg-[#1b1b1b] border border-white/10 ${DEPTH}`}>
                <img src={`${A}/marc.webp`} alt="Marc Friedman" className="block w-full h-auto" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-4 bottom-4 text-[10px] font-mono uppercase tracking-[0.3em] text-white/80">Marc Friedman · Blender + three.js</span>
              </div>
              <FloatPill className="absolute -left-6 top-10 z-10" tilt={-12}>Designer + developer</FloatPill>
              <div className="absolute -right-6 -bottom-8 z-10">
                <SpinBadge text="LET'S BUILD • START A CONVERSATION • " href="#start" label="Start a conversation" size={108} />
              </div>
            </div>
          </div>
          <div>
            <div className="text-lg md:text-xl text-white/75 leading-relaxed space-y-6">
              <p>I&apos;m Marc. For six years I&apos;ve designed and built websites myself, more than 50 of them, for companies in the US, Europe and Africa. The person on your first call is the person who writes the code and builds the 3D.</p>
              <p>Most of my projects start with a lot of questions about how the business runs: what the machines do, where the bottlenecks are, what buyers ask when they visit. The story for the website is usually somewhere in those answers.</p>
              <p>ORVANE and AQUERON came out of that curiosity. I built both from scratch, the models scripted in Blender and the sites in three.js, to see how much of an industrial operation a website can show.</p>
            </div>
            <Link href="/about/" className="inline-flex items-center gap-2 mt-10 text-white/70 hover:text-[#A3D1FF] text-sm font-medium border-b border-white/20 hover:border-[#A3D1FF] pb-0.5 transition-colors">
              More about me
            </Link>
          </div>
        </div>
        <figure className="mt-20 lg:mt-28 m-0 relative">
          <Glow className="inset-[12%] hidden lg:block" />
          <div className={`relative ${DEPTH}`}><LoopVideo src={`${A}/aqueron-pump.mp4`} poster={`${A}/aqueron-pump.webp`} className="border border-white/10" label="AQUERON pump explorer" /></div>
          <figcaption className="mt-4 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/50">
            The AQUERON pump explorer · modelled by script in Blender, rendered live in the browser
          </figcaption>
        </figure>
      </EditorialSection>

      <ServiceNavigator currentSlug="manufacturing-websites" />

      <section id="start" className="relative bg-[#0a0a0a] py-32 md:py-40 px-6 lg:px-12 border-t border-white/10 overflow-hidden">
        <SilkCanvas flip />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#A3D1FF]/5 rounded-full blur-[120px] pointer-events-none" />
        <ScrollSpiral className="absolute -bottom-12 -right-10 hidden lg:block opacity-80" size={280} turn={-180} />
        <div className="max-w-7xl mx-auto relative grid lg:grid-cols-[5fr_6fr] gap-12 lg:gap-20">
          <div>
            <ChapterMarker number="Colophon" label="Start a conversation" />
            <h2 className="text-white leading-[0.95] tracking-[-0.04em] mb-10" style={{ fontFamily: SERIF, fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', fontWeight: 400 }}>
              What is the first thing you show a customer{' '}
              <em className="italic text-[#A3D1FF]">when they visit your business?</em>
            </h2>
            <p className="text-xl text-white/70 leading-relaxed">
              I&apos;d love to understand what makes your company exceptional and explore how we could communicate that online.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
