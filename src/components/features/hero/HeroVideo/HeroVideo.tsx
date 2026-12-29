import { useMediaQuery } from "@/hooks";
import heroPoster from "@/assets/images/hero-poster.webp";
import heroVideoLarge from "@/assets/videos/hero-960.mp4";
import heroVideoSmall from "@/assets/videos/hero-640.mp4";

/**
 * Bloc video du hero.
 *
 * Deux encodages carres sans audio : 640 px (~1,8 Mo) sous lg, 960 px
 * (~3,8 Mo) au-dessus. Si l'utilisateur demande moins d'animations, seule
 * l'image fixe est affichee.
 */
export function HeroVideo() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <div className="relative flex justify-center lg:justify-end items-center">
      <div
        className="relative w-full max-w-[22rem] md:max-w-md lg:max-w-none lg:w-[min(100%,34rem,calc(100svh-10rem))] aspect-[4/5] lg:aspect-square overflow-hidden shadow-2xl group transition-all duration-700"
        style={{ borderRadius: "48% 52% 68% 32% / 42% 66% 34% 58%" }}
      >
        {reduceMotion ? (
          <img src={heroPoster} alt="" className="w-full h-full object-cover" />
        ) : (
          <video
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={heroPoster}
            aria-hidden="true"
          >
            <source src={heroVideoSmall} type="video/mp4" media="(max-width: 1023px)" />
            <source src={heroVideoLarge} type="video/mp4" />
          </video>
        )}
      </div>
    </div>
  );
}
