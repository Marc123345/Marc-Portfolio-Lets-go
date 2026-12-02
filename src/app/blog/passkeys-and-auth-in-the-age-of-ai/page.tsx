import type { Metadata } from 'next';
import PasskeysPost from '@/pages-ported/blog/passkeys-and-auth-in-the-age-of-ai';

const title = "Passkeys and Rethinking Login in the Age of AI";
const description =
  "Why passwords and text-message codes are losing to AI-written phishing, how passkeys work and how I add them to Next.js, and how to give AI agents access without handing over a password.";
const url = 'https://www.marcfriedmanportfolio.com/blog/passkeys-and-auth-in-the-age-of-ai/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <PasskeysPost />;
}
