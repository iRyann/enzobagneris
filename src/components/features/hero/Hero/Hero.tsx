import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroVideo } from '../HeroVideo/HeroVideo';

/**
 * Section hero d'accueil.
 */
export function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden pt-28 pb-20 lg:min-h-[100svh] lg:pt-24 lg:pb-16">
      <div className="absolute top-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-20 right-10 w-64 h-64 bg-nature-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-nature-dark rounded-full blur-3xl"></div>
      </div>

      <div className="site-container grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div className="text-center lg:text-left space-y-8 lg:space-y-10 z-20">
          <div className="space-y-4">
            <p className="font-heading italic text-2xl text-nature-accent">Bonjour, je suis</p>
            <h1 className="font-display text-[clamp(3rem,9vw,6.5rem)] text-nature-dark leading-[0.9]">
              ENZO<br />BAGNERIS
            </h1>

            <div className="flex flex-col items-center lg:items-start gap-4 mt-8">
              <span className="bg-nature-accent text-nature-light px-6 py-2 text-xl md:text-2xl font-heading italic transform -rotate-2 shadow-lg">
                Animateur nature
              </span>
              <span className="flex items-center gap-3 text-2xl md:text-3xl font-serif text-nature-dark mt-2">
                <span className="italic font-light">&</span>
                <span className="bg-nature-soft text-nature-dark px-6 py-2 transform rotate-1 border border-nature-dark/20 shadow-md">
                  Initiateur montagnisme
                </span>
              </span>
            </div>
          </div>

          <div className="relative max-w-xl mx-auto lg:mx-0 py-2 lg:py-4 lg:pl-8 lg:border-l-4 lg:border-nature-accent/30">
            <p className="font-serif text-nature-text text-lg md:text-xl xl:text-2xl leading-relaxed text-pretty">
              <strong className="text-nature-dark font-bold">
                Médiateur scientifique environnemental
              </strong>
              , je conçois des animations et ateliers pédagogiques pour{' '}
              <span className="italic text-nature-accent font-medium">
                les milieux scolaires comme professionnels
              </span>{' '}
              (CSE, entreprises engagées RSE).
            </p>
          </div>

          <div className="pt-4">
            <Link
              to={{ pathname: '/', hash: '#contact' }}
              className="inline-block px-10 py-4 bg-nature-dark text-nature-light font-display text-lg tracking-widest hover:bg-nature-accent hover:-translate-y-1 transition-all duration-300 shadow-xl"
            >
              ME CONTACTER
            </Link>
          </div>
        </div>

        <HeroVideo />
      </div>

      <Link
        to={{ pathname: '/', hash: '#about' }}
        className="hidden lg:block absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-nature-dark/50 hover:text-nature-dark transition-colors z-20"
      >
        <ArrowDown size={32} />
      </Link>
    </section>
  );
}
