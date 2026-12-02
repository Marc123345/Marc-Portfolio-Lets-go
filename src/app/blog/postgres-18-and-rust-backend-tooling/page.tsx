import type { Metadata } from 'next';
import PostgresRustPost from '@/pages-ported/blog/postgres-18-and-rust-backend-tooling';

const title = "Postgres 18, Rust Tooling and the Backend Stack I Use Now";
const description =
  "The Postgres 18 features worth upgrading for, why so much JavaScript tooling is now written in Rust, and how I adopt newer backend tools without betting a client project on them.";
const url = 'https://www.marcfriedmanportfolio.com/blog/postgres-18-and-rust-backend-tooling/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <PostgresRustPost />;
}
