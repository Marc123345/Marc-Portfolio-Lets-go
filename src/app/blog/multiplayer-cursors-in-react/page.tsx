import type { Metadata } from 'next';
import CursorsPost from '@/pages-ported/blog/multiplayer-cursors-in-react';

const title = "Multiplayer Cursors in 50 Lines of React";
const description =
  "Show live cursors for everyone reading the same page with a React hook and a Cloudflare Durable Object. The cursors on this post are real: open it in two windows to see.";
const url = 'https://www.marcfriedmanportfolio.com/blog/multiplayer-cursors-in-react/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <CursorsPost />;
}
