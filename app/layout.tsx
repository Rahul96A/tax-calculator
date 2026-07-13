import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Take-Home — US State Income Tax Calculator',
  description:
    'Estimate your take-home pay in any US state. 2025 federal and state brackets, FICA, and filing status — updated live as you type.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
