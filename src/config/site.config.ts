/**
 * Configuration generale du site.
 */
export const siteConfig = {
  name: "Enzo Bagneris",
  title: "Enzo Bagneris | Animateur nature à Toulouse : écoles, CSE, RSE",
  description:
    "Animateur nature et médiateur scientifique à Toulouse et environs : ateliers pédagogiques pour les écoles, programmes nature pour les CSE, démarches RSE et études naturalistes.",
  url: "https://www.enzobagneris.fr",
  author: {
    name: "Enzo Bagneris",
    email: "contact@enzobagneris.fr",
    phone: "+33 7 69 64 14 81",
    phoneCompact: "0769641481",
  },
  social: {
    instagram: "https://instagram.com/enphotto",
    linkedin: "https://linkedin.com/in/enzo-bagneris",
  },
  location: "Toulouse et environs",
  /**
   * Mentions legales. `siret` et `address` sont affiches seulement s'ils sont
   * renseignes : a completer si l'activite est exercee en nom propre
   * (micro-entreprise), obligatoire dans ce cas (LCEN, art. 6-III).
   */
  legal: {
    publisher: "Enzo Bagneris",
    siret: "",
    address: "",
    host: {
      name: "Vercel Inc.",
      address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
      url: "https://vercel.com",
    },
    dataHost: {
      name: "Supabase",
      address: "65 Chulia Street #38-02/03, OCBC Centre, Singapour 049513",
      url: "https://supabase.com",
    },
  },
} as const;
