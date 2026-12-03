import { CartDrawer } from '@/components/layout/CartDrawer';
import { ConciergePill } from '@/components/layout/ConciergePill';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Preloader } from '@/components/layout/Preloader';
import { PageTransition } from '@/components/motion/PageTransition';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { QuickViewModal } from '@/components/store/QuickViewModal';
import { SearchModal } from '@/components/store/SearchModal';
import { CartProvider } from '@/context/CartContext';
import { StoreProvider } from '@/context/StoreContext';
import type { Metadata } from 'next';
import { Antic_Didone, Bodoni_Moda, Urbanist } from 'next/font/google';
import './globals.css';

const anticDidone = Antic_Didone({
  variable: '--font-display',
  subsets: ['latin'],
  weight: '400',
});

const bodoniModa = Bodoni_Moda({
  variable: '--font-bodoni',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const urbanist = Urbanist({
  variable: '--font-urbanist',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'RAAMIKA — Elegance Woven Through Generations',
  description:
    'Discover exquisite sarees that celebrate timeless craftsmanship, rich traditions, and the beauty of Indian culture.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-overlap-transition
      suppressHydrationWarning
      className={`${anticDidone.variable} ${bodoniModa.variable} ${urbanist.variable} h-full antialiased`}
    >
      <body className="min-h-full font-urbanist text-[#252525]">
        <Preloader />
        <StoreProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <SearchModal />
            <QuickViewModal />
            <ConciergePill />
            <SmoothScroll>
              <PageTransition>{children}</PageTransition>
              <Footer />
            </SmoothScroll>
          </CartProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
