import React from "react";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TypeAnimation } from "react-type-animation";

const HERO_BACKGROUND =
  "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784715413/wmremove-transformed_cxwq5u.jpg";

// const HERO_PHONE_IMAGE =
//   "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784703184/Gemini_Generated_Image_wsuo1ewsuo1ewsuo-removebg-preview_kb4knm.png";

const isValidImageSrc = (src) =>
  typeof src === "string" && src.trim().length > 0;

export default function Hero() {
  const { t, i18n } = useTranslation();

  const hasBackground = isValidImageSrc(HERO_BACKGROUND);
  // const hasPhoneImage = isValidImageSrc(HERO_PHONE_IMAGE);

  return (
    <section
      className="relative min-h-screen lg:min-h-[120vh] overflow-hidden bg-scroll lg:bg-fixed bg-cover bg-center bg-[#3f444a]"
      style={
        hasBackground
          ? { backgroundImage: `url("${HERO_BACKGROUND}")` }
          : undefined
      }
    >
      {/* Animation Styles */}
      <style>{`
        @keyframes heroFadeUp {
          0% {
            opacity: 0;
            transform: translateY(28px);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes heroFadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes heroImgIn {
          0% {
            opacity: 0;
            transform: translateY(60px) scale(0.75) rotate(-4deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1.05) rotate(-4deg);
          }
        }

        @keyframes heroImgFloat {
          0% {
            transform: translateY(0) scale(1.05) rotate(-4deg);
          }
          25% {
            transform: translateY(-22px) scale(1.07) rotate(-2deg);
          }
          50% {
            transform: translateY(-8px) scale(1.05) rotate(-4.5deg);
          }
          75% {
            transform: translateY(-26px) scale(1.06) rotate(-3deg);
          }
          100% {
            transform: translateY(0) scale(1.05) rotate(-4deg);
          }
        }

        @keyframes gradientSlide {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        .hero-fade-up {
          animation: heroFadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .hero-word {
          display: inline-block;
          animation: heroFadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .hero-fade-in {
          animation: heroFadeIn 1s ease-out both;
        }

        .hero-img-in {
          animation:
            heroImgIn 1.2s ease-out both,
            heroImgFloat 5.5s ease-in-out 1.2s infinite;
        }

        .hero-gradient-bar {
          background: linear-gradient(
            90deg,
            #0E537A,
            #0E537A,
            #FD5C58,
            #0E537A
          );
          background-size: 200% 100%;
          animation: gradientSlide 4s linear infinite;
        }

        .hero-description {
          opacity: 0;
          transform: translateY(30px);
          animation: heroFadeUp 1s ease forwards;
          animation-delay: 0.6s;
        }

        /* FIX: line-height was too tight (1.08) for an extrabold uppercase
           display face, which clipped the cap-height/ascenders on "WHERE"
           against the section's overflow-hidden boundary. Loosened to 1.15
           and added a small top padding buffer so nothing gets cut off. */
        .hero-heading {
          font-size: clamp(1.75rem, 5vw, 3.2rem);
          line-height: 1.15;
          padding-top: 0.12em;
          margin-bottom: 0.6rem;
        }

        /* Phone image: fluid across all breakpoints. Bumped up so the
           image reads noticeably bigger at every breakpoint. */
        .hero-phone-img {
          height: clamp(360px, 65vh, 1000px);
        }

        /* TABLET (641px–1024px): dedicated tuning so the heading/description
           don't just inherit the tight base line-height and end up cramped. */
        @media (min-width: 641px) and (max-width: 1024px) {
          .hero-heading {
            font-size: clamp(2rem, 4.2vw, 2.6rem);
            line-height: 1.3;
            letter-spacing: -0.005em;
            margin-bottom: 0.75rem;
          }

          .hero-description {
            line-height: 1.85;
            margin-top: 1rem;
          }

          .hero-phone-img {
            height: clamp(400px, 68vh, 760px) !important;
          }
        }

        @media (max-width: 640px) {
          .hero-heading {
            font-size: clamp(1.4rem, 6.5vw, 1.9rem);
            line-height: 1.4;
            letter-spacing: -0.005em;
            margin-bottom: 0.85rem;
          }

          .hero-description {
            font-size: 0.95rem;
            line-height: 1.8;
            max-width: 100%;
            margin-top: 0.75rem;
          }

          /* Bigger, dedicated mobile sizing for the phone image so it
             doesn't share the same vh formula as desktop/tablet — phones
             are tall and narrow, so it can scale more aggressively while
             staying capped so it never overwhelms very tall screens. */
          .hero-phone-img {
            margin-top: 16px;
            height: clamp(340px, 75vh, 620px) !important;
          }
        }

        @media (max-width: 380px) {
          .hero-heading {
            font-size: clamp(1.2rem, 7vw, 1.6rem);
            line-height: 1.4;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-fade-up,
          .hero-fade-in,
          .hero-img-in,
          .hero-gradient-bar,
          .hero-description,
          .hero-word {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3f444a]/35 via-[#3f444a]/20 to-[#3f444a]/45" />

      {/* Menu Button */}
      <div
        className="absolute z-30 md:top-10 md:left-8"
        style={{
          top: "max(1rem, env(safe-area-inset-top))",
          left: "max(1rem, env(safe-area-inset-left))",
        }}
      >
        <button
          type="button"
          aria-label={t("hero.menuLabel", "Open menu")}
          className="flex items-center justify-center"
        >
          <Menu
            size={26}
            strokeWidth={1.8}
            className="md:hidden text-gray-300"
          />

          <Menu
            size={34}
            strokeWidth={1.8}
            className="hidden md:block text-gray-300"
          />
        </button>
      </div>

      {/* Main Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto min-h-[80svh] lg:min-h-[80vh] w-full px-4 sm:px-6 md:px-10 lg:px-16 flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-8 lg:gap-0 pb-10 lg:py-0"
        style={{
          paddingTop: "max(5.5rem, calc(env(safe-area-inset-top) + 4.5rem))",
        }}
      >

        {/* Text Content */}
        <div className="relative z-10 w-full lg:w-1/2 lg:mt-20 max-w-2xl text-white text-left order-2 lg:order-1 mt-10">

          {/* Gradient Line */}
          <div />

          {/* NEW HERO HEADING */}
          <h1 className="hero-heading font-lg uppercase tracking-tight">
            <span className="hero-word" style={{ animationDelay: "0.1s" }}>
              {t("hero.titlePrefix", "NEW ERA")}
            </span>{" "}
            <span className="hero-word" style={{ animationDelay: "0.28s" }}>
              {t("hero.titleHighlight", "OF")}
            </span>{" "}
            <span className="hero-word" style={{ animationDelay: "0.46s" }}>
              {t("hero.titleSuffix", "MOBILE ADVERTISING")}
            </span>
          </h1>

          {/* Description */}
          <div className="hero-description mt-5 sm:mt-7 max-w-xl">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg px-5 py-4 sm:px-6 sm:py-5">
              <TypeAnimation
                key={i18n.language}
                sequence={[
                  t(
                    "hero.description",
                    "Programmatic-powered performance marketing platform dedicated to helping brands achieve measurable growth through data, technology, and intelligent media buying. By combining advanced programmatic capabilities with performance-driven strategies, we deliver campaigns optimized for outcomes—not just impressions. Our expertise lies in reaching the right audience at the right moment through automated, real-time advertising that drives customer acquisition, engagement, and long-term value."
                  ),
                ]}
                speed={75}
                cursor={true}
                repeat={0}
                wrapper="p"
                className="text-base sm:text-lg leading-8 font-medium text-white"
              />
            </div>
          </div>
        </div>

        {/* Phone Image */}
      {/* <div className="relative z-20 w-full lg:w-1/2 flex justify-center items-center order-1 lg:order-2 mt-10 sm:mt-8 md:mt-4 lg:mt-0 mb-8 sm:mb-6 md:mb-4 lg:mb-0 overflow-visible">
  {hasPhoneImage && (
    <img
      src={HERO_PHONE_IMAGE}
      alt={t("hero.phoneImageAlt", "Mobile app preview")}
      loading="eager"
      decoding="async"
      className="
        hero-img-in
        hero-phone-img
        w-auto
        max-w-[105%]
        sm:max-w-[100%]
        md:max-w-[115%]
        lg:max-w-[150%]
        xl:max-w-[165%]
        object-contain
        drop-shadow-[0_20px_20px_rgba(0,0,0,0.45)]
      "
    />
  )}
</div> */}
      </div>
    </section>
  );
}