import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Golden Cafe & Biriyani House | Best Biriyani, Thai & Chinese Restaurant in Kaliganj',
  description: 'Enjoy authentic Bangla Biriyani, Thai, and Chinese cuisine at Golden Cafe & Biriyani House in Tushvandar Bazar, Kaliganj. Fresh ingredients, family-friendly dining, and unforgettable flavors.',
  keywords: 'Best Restaurant in Kaliganj, Best Biriyani in Kaliganj, Thai Restaurant, Chinese Restaurant, Family Restaurant, Golden Cafe & Biriyani House, Tushvandar Bazar Restaurant',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth dark`}>
      <body className="antialiased min-h-screen text-[#FAF8F5] bg-[#111111]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
