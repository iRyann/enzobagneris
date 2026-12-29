import { FileSearch, Hand, PenTool } from "lucide-react";

/**
 * Section methode : les supports concus pour chaque animation.
 */
export function ScientificIllustration() {
  return (
    <section className="mt-20 py-24 bg-nature-dark text-nature-light overflow-hidden relative">
      <div className="absolute -left-20 top-20 w-96 h-96 bg-nature-light/5 rounded-full blur-3xl"></div>
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-nature-accent/10 rounded-full blur-3xl"></div>

      <div className="site-container relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3 space-y-8">
            <div>
              <p className="font-display text-sm tracking-[0.2em] text-nature-accent mb-3">MA MÉTHODE</p>
              <h2 className="font-display text-4xl md:text-5xl leading-tight mb-4">
                Chaque animation a ses supports
              </h2>
              <div className="h-1 w-24 bg-nature-accent mb-6"></div>
              <p className="font-serif text-nature-light/80 text-lg leading-relaxed">
                Je n'arrive jamais les mains vides. Chaque intervention s'appuie
                sur des supports que je conçois moi-même, illustrés ou à
                manipuler : c'est ce qui rend la nature observable, et ce qui
                fait qu'on s'en souvient après.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <PenTool className="text-nature-accent w-6 h-6 flex-shrink-0" />
                <div>
                  <h3 className="font-bold font-display text-lg">Illustrer</h3>
                  <p className="text-sm text-nature-light/60">
                    Fiches espèces, affiches, livrets : je dessine et mets en
                    page pour rendre un concept scientifique lisible d'un coup
                    d'œil.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Hand className="text-nature-accent w-6 h-6 flex-shrink-0" />
                <div>
                  <h3 className="font-bold font-display text-lg">Manipuler</h3>
                  <p className="text-sm text-nature-light/60">
                    Kits d'observation, matériaux, jeux de terrain : on apprend
                    en touchant, en construisant, en cherchant soi-même.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <FileSearch className="text-nature-accent w-6 h-6 flex-shrink-0" />
                <div>
                  <h3 className="font-bold font-display text-lg">Transmettre juste</h3>
                  <p className="text-sm text-nature-light/60">
                    Chaque support est vérifié (critères d'identification,
                    exactitude biologique) et adapté à l'âge et au public.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 w-full flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-black/20 transform rotate-2 blur-lg rounded-sm transition-transform duration-500 group-hover:rotate-0"></div>

              <div className="relative bg-[#EAE5D9] p-2 md:p-4 rounded-sm transform rotate-1 transition-transform duration-500 group-hover:rotate-0 shadow-2xl">
                <img loading="lazy" decoding="async"
                  src="/assets/images/portfolio/ficheEspeceModel.webp"
                  alt="Fiche Espèce Milan Royal - Conception Graphique Enzo Bagneris"
                  className="w-full max-w-lg h-auto object-cover border border-nature-dark/10"
                />

                <div className="absolute bottom-6 right-6 bg-nature-dark/90 text-nature-light px-4 py-2 text-xs font-display tracking-widest uppercase rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Fiche Espèce • Milan Royal
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
