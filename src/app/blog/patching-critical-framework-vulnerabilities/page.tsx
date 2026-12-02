import type { Metadata } from 'next';
import PatchingPost from '@/pages-ported/blog/patching-critical-framework-vulnerabilities';

const title = "Patching Critical Server and Framework Vulnerabilities Without Panic";
const description =
  "What React2Shell and the Next.js middleware bypass taught me about patching fast: knowing what you run, judging whether a flaw reaches you, and shipping the fix in hours.";
const url = 'https://www.marcfriedmanportfolio.com/blog/patching-critical-framework-vulnerabilities/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <PatchingPost />;
}
