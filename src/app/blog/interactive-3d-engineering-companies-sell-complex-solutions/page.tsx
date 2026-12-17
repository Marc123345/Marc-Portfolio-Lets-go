import type { Metadata } from 'next';
import Interactive3DEngineeringPage from '@/pages-ported/blog/interactive-3d-engineering-companies-sell-complex-solutions';

const title = "How Interactive 3D Is Changing the Way Engineering Companies Sell Complex Solutions";
const description =
  "Interactive 3D helps engineering firms explain processes and equipment to technical and non-technical buyers. What it does well, what it costs, and when it makes commercial sense.";
const url = 'https://www.marcfriedmanportfolio.com/blog/interactive-3d-engineering-companies-sell-complex-solutions/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article', images: ['/images/case-studies/aqueron/cover.webp'] },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <Interactive3DEngineeringPage />;
}
