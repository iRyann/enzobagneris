import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PartnersList } from "../PartnersList/PartnersList";

/**
 * Section A propos.
 */
export function AboutSection() {
  return (
    <section className="py-16 md:py-20 bg-nature-light relative">
      <div className="site-container">
        <div className="text-center mb-10">
          <p className="font-heading italic text-2xl md:text-3xl text-nature-dark/80">
            "Ils m'ont fait confiance"
          </p>
        </div>

        <PartnersList />

        <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 md:gap-16 items-center max-w-5xl mx-auto">
          <div className="order-2 md:order-1 w-full max-w-[15rem] md:max-w-sm mx-auto">
            <div className="w-full aspect-square rounded-full overflow-hidden border-8 border-nature-soft shadow-xl">
              <img loading="lazy" decoding="async"
                src="/assets/images/presentation/home/profile.webp"
                alt="Enzo Bagneris en nature"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2 space-y-6">
            <div>
              <p className="font-heading italic text-xl text-nature-accent mb-2">
                Qui suis-je ?
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-nature-dark relative inline-block">
                ENZO BAGNERIS
                <span className="absolute -bottom-2 left-0 w-1/3 h-2 bg-nature-accent"></span>
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-nature-text">
              Diplômé en{" "}
              <strong>Gestion des Milieux Naturels et de la Faune</strong> et{" "}
              <strong>Initiateur Montagnisme</strong>, je combine expertise
              technique et passion pour la transmission.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 px-8 py-3 bg-transparent border-2 border-nature-dark text-nature-dark font-display tracking-widest hover:bg-nature-dark hover:text-nature-light transition-all duration-300 group"
              >
                VOIR MON PARCOURS DÉTAILLÉ
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
