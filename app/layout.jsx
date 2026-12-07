import { Cinzel, Manrope } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';

const display = Cinzel({ subsets: ['latin', 'latin-ext'], weight: ['500', '700', '900'], variable: '--font-display', display: 'swap' });
const body = Manrope({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-body', display: 'swap' });

export const metadata = {
  title: 'Sezer 13 Barbershop: Ташкент и Дубай',
  description: 'Премиальный барбершоп в Ташкенте и Дубае. Стрижки, борода, королевский уход, Академия Sezer 13 и онлайн-запись.',
  openGraph: {
    title: 'Sezer 13 Barbershop',
    description: 'Премиальный сервис в Ташкенте и Дубае. Онлайн-запись 24/7.',
    images: ['/images/work-2.jpg'],
  },
};

export const viewport = { themeColor: '#14100f' };

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
