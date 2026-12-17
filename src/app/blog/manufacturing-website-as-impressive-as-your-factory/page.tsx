import type { Metadata } from 'next';
import ManufacturingWebsiteFactoryPage from '@/pages-ported/blog/manufacturing-website-as-impressive-as-your-factory';

const title = "Why Your Manufacturing Website Should Be as Impressive as Your Factory";
const description =
  "Most manufacturers look far smaller online than they are. How buyers judge suppliers from a screen, how to show capacity and precision, and where a virtual factory tour fits.";
const url = 'https://www.marcfriedmanportfolio.com/blog/manufacturing-website-as-impressive-as-your-factory/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article', images: ['/images/case-studies/orvane/cover.webp'] },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <ManufacturingWebsiteFactoryPage />;
}
