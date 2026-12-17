import type { Metadata } from 'next';
import AqueronPage from '@/pages-ported/work/case-studies/AqueronPage';

const title = 'AQUERON, Water Infrastructure 3D Website Concept | Marc Friedman';
const description = 'A concept website for a water-treatment engineering firm: a six-stage 3D plant journey, a pump explorer and a performance pass from 1,470 to 370 draw calls.';
const url = 'https://www.marcfriedmanportfolio.com/work/case-studies/aqueron/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: ['/images/case-studies/aqueron/cover.webp'] },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <AqueronPage />;
}
