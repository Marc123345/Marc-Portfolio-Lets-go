"use client";

import NextLink from 'next/link';
import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

/**
 * Shared shell for the industrial-websites article series. Same markup as the
 * other blog posts (hero, prose body, contact form, related cards) so the
 * three articles stay identical in structure.
 */
type Related = { href: string; title: string; blurb: string; image: string };

export default function IndustrialArticle({
  slug,
  title,
  description,
  date,
  isoDate,
  readTime,
  image,
  imageAlt,
  faq,
  related,
  children,
}: {
  slug: string;
  title: string;
  description: string;
  date: string;
  isoDate: string;
  readTime: string;
  image: string;
  imageAlt: string;
  faq: { q: string; a: string }[];
  related: Related[];
  children: React.ReactNode;
}) {
  const url = `https://www.marcfriedmanportfolio.com/blog/${slug}`;
  const blogPostSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: `https://www.marcfriedmanportfolio.com${image}`,
    datePublished: isoDate,
    dateModified: isoDate,
    author: { '@type': 'Person', name: 'Marc Friedman', url: 'https://www.marcfriedmanportfolio.com/about' },
    publisher: {
      '@type': 'Organization',
      name: 'Marc Friedman Design & Development',
      logo: { '@type': 'ImageObject', url: 'https://www.marcfriedmanportfolio.com/apple-touch-icon.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-4xl mx-auto">
          <NextLink href="/blog" className="flex items-center gap-2 text-[#A3D1FF] hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </NextLink>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">{title}</h1>
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-white">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Clock className="w-4 h-4" />
              <span>{readTime}</span>
            </div>
          </div>
          <div className="overflow-hidden mb-8">
            <img src={image} alt={imageAlt} className="block w-full h-auto" />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg prose-invert max-w-none">
            {children}
            <h2>Frequently Asked Questions</h2>
            {faq.map((f) => (
              <p key={f.q}>
                <strong>{f.q}</strong>
                <br />
                {f.a}
              </p>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-white/10">
            <h2 className="text-3xl font-bold text-white mb-4">Want to talk about your site?</h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl">
              Tell me what you make and what buyers find hardest to understand about it. I&rsquo;ll tell you honestly
              whether 3D would help, or whether better photography and clearer pages would do the job. More detail on
              the <NextLink href="/services/manufacturing-websites/" className="text-[#A3D1FF] hover:underline">websites for manufacturers</NextLink> page.
            </p>
            <ContactForm />
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-2xl font-semibold text-white mb-6">Related</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {related.map((r) => (
                <div key={r.href} className="bg-[#1b1b1b] overflow-hidden border border-white/10 hover:border-[#A3D1FF] transition-all group">
                  <div className="overflow-hidden">
                    <img src={r.image} alt={r.title} className="block w-full h-auto transform group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-[#A3D1FF] transition-colors">{r.title}</h4>
                    <p className="text-white text-sm mb-4">{r.blurb}</p>
                    <NextLink href={r.href} className="text-[#A3D1FF] text-sm flex items-center gap-1 hover:underline">
                      Read more
                      <ArrowRight className="w-3 h-3" />
                    </NextLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Figure({ src, caption }: { src: string; caption: string }) {
  return (
    <figure className="not-prose my-10">
      <img src={src} alt={caption} className="block w-full h-auto border border-white/10" loading="lazy" />
      <figcaption className="mt-3 text-xs font-mono uppercase tracking-[0.2em] text-white/50">{caption}</figcaption>
    </figure>
  );
}
