import { Footer } from '../Footer/Footer';
import { Navbar } from '../Navbar/Navbar';

/**
 * Layout general de page.
 */
export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-[100svh] font-serif bg-nature-light print:bg-white">
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="flex-grow">{children}</main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
