"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

/*
  Shared frame for blog posts: schema, hero, prose body, CTA with the contact
  form and related articles. Same markup as the hand-written posts in
  src/pages-ported/blog, pulled into one place.
*/

const SITE = 'https://www.marcfriedmanportfolio.com';

type Related = { slug: string; title: string; blurb: string; image: string };

type Props = {
  slug: string;
  title: string;
  description: string;
  date: string; // "December 2, 2026"
  isoDate: string; // "2026-12-02"
  readTime: string;
  image: string;
  imageAlt: string;
  faq: { q: string; a: string }[];
  cta: { heading: string; body: string };
  related: Related[];
  children: React.ReactNode;
};

export default function PostShell(p: Props) {
  const blogPostSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    image: p.image,
    datePublished: `${p.isoDate}T09:00:00+00:00`,
    dateModified: `${p.isoDate}T09:00:00+00:00`,
    author: { '@type': 'Person', name: 'Marc Friedman', url: `${SITE}/about` },
    publisher: {
      '@type': 'Organization',
      name: 'Marc Friedman Design & Development',
      logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/blog/${p.slug}` },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="flex w-fit items-center gap-2 text-[#A3D1FF] hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">{p.title}</h1>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-white">
              <Calendar className="w-4 h-4" />
              <span>{p.date}</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Clock className="w-4 h-4" />
              <span>{p.readTime}</span>
            </div>
          </div>

          <div className="overflow-hidden mb-8">
            <img src={p.image} alt={p.imageAlt} className="block w-full h-auto" />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg prose-invert max-w-none">
            {p.children}

            <h2>Frequently Asked Questions</h2>
            {p.faq.map((f) => (
              <p key={f.q}>
                <strong>{f.q}</strong>
                <br />
                {f.a}
              </p>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-white/10">
            <h2 className="text-3xl font-bold text-white mb-4">{p.cta.heading}</h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl">{p.cta.body}</p>
            <ContactForm />
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-2xl font-semibold text-white mb-6">Related Articles</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {p.related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="block bg-[#1b1b1b] overflow-hidden border border-white/10 hover:border-[#A3D1FF] transition-all group"
                >
                  <div className="overflow-hidden">
                    <img
                      src={r.image}
                      alt=""
                      className="block w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-[#A3D1FF] transition-colors">
                      {r.title}
                    </h4>
                    <p className="text-white text-sm mb-4">{r.blurb}</p>
                    <span className="text-[#A3D1FF] text-sm flex items-center gap-1">
                      Read Article
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Code listing that keeps its whitespace inside .prose. */
export function Code({ children, label }: { children: string; label?: string }) {
  return (
    <figure className="not-prose my-8">
      {label && <figcaption className="font-mono text-xs text-white/50 mb-2">{label}</figcaption>}
      <pre className="overflow-x-auto rounded-[10px] border border-white/10 bg-[#111] p-4 md:p-5 font-mono text-[13px] leading-relaxed text-white/85">
        <code>{children}</code>
      </pre>
    </figure>
  );
}

/** Highlighted aside, same look as the "A quick test" boxes in older posts. */
export function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="ui-card p-6 my-8 not-prose">
      <h4 className="text-white font-semibold mb-2">{title}</h4>
      <div className="text-white/70 space-y-3">{children}</div>
    </div>
  );
}
