import type { Metadata } from 'next';
import ShadersPost from '@/pages-ported/blog/glsl-shaders-in-react-interactive-images';

const title = "Custom GLSL Shaders in React: Turning Boring Images into Interactive Fluid";
const description =
  "Build a mouse-driven ripple effect on an image with a hand-written GLSL shader and React, no 3D library needed. With a live demo whose uniforms you can tweak in real time.";
const url = 'https://www.marcfriedmanportfolio.com/blog/glsl-shaders-in-react-interactive-images/';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return <ShadersPost />;
}
