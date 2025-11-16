import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Morning Mayhem ? Town of Snowball',
  description: 'A playful interactive micro-story',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0b0f19',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
