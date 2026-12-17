import type { Metadata } from 'next';
import OrvanePage from '@/pages-ported/work/case-studies/OrvanePage';

const title = 'ORVANE, Virtual Factory Tour Concept | Marc Friedman';
const description = 'A concept website for a precision manufacturer: a Blender-modelled factory hall buyers can walk through in the browser, with an exploded gearbox and six pinned stations.';
const url = 'https://www.marcfriedmanportfolio.com/work/case-studies/orvane/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: ['/images/case-studies/orvane/cover.webp'] },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <OrvanePage />;
}
