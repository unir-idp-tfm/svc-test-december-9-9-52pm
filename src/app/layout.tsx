import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'test-december-9-9-52pm',
  description: "test diciembre 9:52pm",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
