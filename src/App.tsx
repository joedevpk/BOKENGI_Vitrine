import { UpdateNotice } from './components/UpdateNotice';
import { Releases } from './sections/Releases';
import { Creator } from './sections/Creator';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Problem } from './sections/Problem';
import { Features } from './sections/Features';
import { HowItWorks } from './sections/HowItWorks';
import { Offline } from './sections/Offline';
import { Sectors } from './sections/Sectors';
import { Preview } from './sections/Preview';
import { WhyBokengi } from './sections/WhyBokengi';
import { Demo } from './sections/Demo';
import { Faq } from './sections/Faq';
import { Legal } from './sections/Legal';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Revenir en haut de la page"
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-lg transition-all duration-300 hover:bg-primary-600 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Offline />
        <Sectors />
        <Preview />
        <WhyBokengi />
        <Demo />
        <Releases />
        <Creator />
        <Faq />
        <Legal />
      </main>
      <Footer />
      <BackToTop />
      <UpdateNotice />
    </div>
  );
}
