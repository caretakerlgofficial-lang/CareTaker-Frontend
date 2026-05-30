import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata = {
  metadataBase: new URL('https://caretakerapp.com'),
  title: 'CareTaker - Student Luggage Storage & Live Transit Shuttle',
  description: 'The ultimate storage and shuttle solution for LPU students. Secure vacation luggage storage with barcode/QR check-in, plus live GPS-tracked airport/campus shuttle rides. Safe, affordable, and trusted.',
  keywords: 'LPU student luggage storage, LPU campus shuttle, Lovely Professional University vacation storage, airport shuttle Jalandhar, secure hostel luggage pickup, CareTaker LPU',
  authors: [{ name: 'CareTaker Team' }],
  creator: 'CareTaker',
  publisher: 'CareTaker',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'CareTaker - Student Luggage Storage & Live Transit Shuttle',
    description: 'Secure student luggage storage and live GPS-tracked airport/campus shuttle rides. Trusted by 2000+ LPU students.',
    url: 'https://caretakerapp.com',
    siteName: 'CareTaker',
    images: [
      {
        url: '/favicon.svg',
        width: 512,
        height: 512,
        alt: 'CareTaker Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'CareTaker - Student Storage & Shuttle Services',
    description: 'Secure luggage storage and live-tracked campus/airport shuttles. Travel stress-free.',
    images: ['/favicon.svg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta name="theme-color" content="#f3d75c" />
      </head>
      <body className="antialiased">
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
