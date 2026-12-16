import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ebiznis',
  description: 'Système d’exploitation unifié pour les entreprises haïtiennes. Profil certifié, Site Web e-commerce .ebiznis.ht, Caisse POS avec MonCash/NatCash, Stocks ERP et Moteur de Découverte.',
  icons: {
    icon: [
      { url: '/images/e-biznis-icon.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/images/e-biznis-icon.png',
    apple: '/images/e-biznis-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="light">
      <head>
        <link rel="icon" href="/images/e-biznis-icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/e-biznis-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Dancing+Script:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Manrope:wght@400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800&family=Nunito+Sans:wght@400;500;600;700;800&family=Open+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Roboto:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-white text-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
