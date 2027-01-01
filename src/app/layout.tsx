import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vertens Global | Consultoría HSE & Cumplimiento Normativo en Latam',
  description:
    'Plataforma y consultora HSE para Chile, Perú, Colombia, México y Argentina. Cumplimiento legal local, planes mensuales, red de especialistas y auditorías ISO 45001.',
  metadataBase: new URL('https://vertensglobal.com'),
  openGraph: {
    title: 'Vertens Global | Consultoría HSE en Latinoamérica',
    description:
      'Prevención de riesgos en terreno y gestión normativa adaptada a la legislación vigente de cada país en Latam.',
    url: 'https://vertensglobal.com',
    siteName: 'Vertens Global',
    locale: 'es_CL',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
