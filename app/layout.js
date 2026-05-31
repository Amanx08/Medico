import './globals.css';

export const metadata = {
  title: 'Medilab - Medical Bootstrap Template',
  description: 'Medilab medical template built with Next.js, preserving the original Bootstrap design and responsive layout.',
  keywords: ['Medilab', 'medical', 'healthcare', 'clinic', 'doctors', 'appointments'],
  openGraph: {
    title: 'Medilab - Medical Bootstrap Template',
    description: 'Medilab medical template built with Next.js, preserving the original Bootstrap design and responsive layout.',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
