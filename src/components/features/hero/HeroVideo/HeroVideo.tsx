import heroPoster from "@/assets/images/placeholders/hero-poster.svg";
import heroVideo from "@/assets/videos/hero.mp4";

/**
 * Bloc video du hero.
 */
export function HeroVideo() {
  return (
    <div className="relative flex justify-center lg:justify-end items-center">
      <div
        className="relative w-full max-w-[22rem] md:max-w-md lg:max-w-none lg:w-[min(100%,34rem,calc(100svh-10rem))] aspect-[4/5] lg:aspect-square overflow-hidden shadow-2xl group transition-all duration-700"
        style={{ borderRadius: "48% 52% 68% 32% / 42% 66% 34% 58%" }}
      >
        <video
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
        >
          <source src={heroVideo} type="video/mp4" />
          Votre navigateur ne supporte pas la balise video.
        </video>
      </div>
    </div>
  );
}
