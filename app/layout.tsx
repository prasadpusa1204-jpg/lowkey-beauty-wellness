import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Header } from '../src/components/Header';
import { Footer } from '../src/components/Footer';
import { CartDrawer } from '../src/components/CartDrawer';
import { Toast } from '../src/components/Toast';

export const metadata: Metadata = {
  title: 'Lowkey — Beauty & Wellness Essentials',
  description: 'Thoughtfully curated beauty and wellness essentials.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen flex flex-col bg-[#FDEED8] text-[#480612]">
            <Header />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
            <CartDrawer />
            <Toast />
          </div>
        </Providers>
      </body>
    </html>
  );
}
