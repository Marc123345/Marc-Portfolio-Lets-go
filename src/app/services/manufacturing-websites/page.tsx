import type { Metadata } from 'next';
import ManufacturingWebsitesPage from '@/pages-ported/services/ManufacturingWebsitesPage';

const title = 'Websites for Manufacturers & Engineering Companies | 3D Factory Tours | Marc Friedman';
const description =
  'Immersive websites, interactive 3D and digital strategy for manufacturing, engineering and infrastructure companies. Show buyers your facility, products and processes before they visit.';
const url = 'https://www.marcfriedmanportfolio.com/services/manufacturing-websites/';
const image = 'https://www.marcfriedmanportfolio.com/images/manufacturing-websites/og.jpg';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: [{ url: image, width: 1200, height: 627 }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Websites for Manufacturers and Engineering Companies',
  serviceType: 'Immersive website design and interactive 3D',
  url,
  areaServed: 'Worldwide',
  description,
  provider: {
    '@type': 'Person',
    name: 'Marc Friedman',
    jobTitle: 'Full-Stack Designer & Developer',
    url: 'https://www.marcfriedmanportfolio.com/about/',
    sameAs: [
      'https://www.linkedin.com/in/portfolio2/',
      'https://clutch.co/profile/marc-friedman-design-agency',
      'https://www.awwwards.com/marc-friedman/',
      'https://www.designrush.com/agency/profile/marc-friedman-design-agency',
    ],
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ManufacturingWebsitesPage />
    </>
  );
}
