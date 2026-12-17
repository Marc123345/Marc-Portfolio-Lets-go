import type { Metadata } from 'next';
import B2BBuyersBeforeQuotePage from '@/pages-ported/blog/what-b2b-buyers-need-to-see-before-requesting-a-quote';

const title = "What B2B Buyers Need to See on Your Website Before Requesting a Quote";
const description =
  "For CEOs, managing directors and sales directors: how B2B buyers decide, the technical evidence that builds credibility, and how to design a website that brings in better-qualified enquiries.";
const url = 'https://www.marcfriedmanportfolio.com/blog/what-b2b-buyers-need-to-see-before-requesting-a-quote/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article', images: ['/images/case-studies/orvane/explore.webp'] },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <B2BBuyersBeforeQuotePage />;
}
