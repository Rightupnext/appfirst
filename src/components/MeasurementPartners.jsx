import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const partners = [
  {
    name: "Branch",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784788371/branch_logo_navy-7e548f86d075abfb2faf4d2097d5349d1da404030f5825a01f6e24d36cc60c46_f2oq6g.svg",
  },
  {
    name: "Adjust",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784788371/adjust_14-09-2021_klxpvc.png",
  },
  {
    name: "AppsFlyer",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784788372/AppsFlyer_New_Logo_s3rwms.png",
  },
  {
    name: "Kochava",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784788371/kochava_blue_004caa_color_oxbq09.png",
  },
  {
    name: "Singular",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784788371/singular_15012020_td7doy.png",
  },
  {
    name: "Apptrove",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784789905/images2_m3obm6.png",
  },
  {
    name: "AppMetrica",
    logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784788371/appmetrica_adapty_gmn64j.png",
  },
];

// Duplicated once so the track can scroll from 0% to -50% and loop
// seamlessly — the viewer never sees a seam or a jump-cut reset.
const track = [...partners, ...partners];

export default function MeasurementPartners() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-white py-24">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-sky-100 blur-3xl opacity-40"></div>
        <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-orange-100 blur-3xl opacity-40"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-5"
        >
          <span className="rounded-full border border-sky-200 bg-sky-50 px-5 py-2 text-sm font-semibold text-sky-700">
            Trusted Attribution Platforms
          </span>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
            {t("measurement.heading1", "Our")}{" "}
            <span className="bg-gradient-to-r from-[#0E537A] to-[#FD5C58] bg-clip-text text-transparent">
              {t("measurement.heading2", "Measurement")}
            </span>{" "}
            {t("measurement.heading3", "Partners")}
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#0E537A] to-[#FD5C58]" />

         <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
  {t(
    "measurement.description",
    "Integrating with the world's leading mobile measurement partners to deliver accurate attribution, analytics, and campaign performance."
  )}
</p>
        </motion.div>
      </div>

      {/* Scrolling logo marquee — full-bleed, outside the max-w container
          so the fade-out edges reach the true viewport edge. */}
      <div className="group relative w-full overflow-hidden">
        {/* left/right fade masks so cards don't hard-cut at the edge */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

        <div className="marquee-track flex w-max gap-6 py-2 group-hover:[animation-play-state:paused]">
          {track.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="group/card relative flex h-36 w-40 flex-none flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-[#0E537A]/40 hover:shadow-xl sm:w-48"
            >
              {/* subtle top accent bar, reveals on hover */}
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0E537A] to-[#FD5C58] transition-transform duration-300 group-hover/card:scale-x-100" />

              {/* fixed-height logo stage: every logo gets the same visual weight
                  regardless of its native file dimensions */}
              <div className="flex h-16 w-full items-center justify-center px-6">
                <img
                  src={item.logo}
                  alt={`${item.name} logo`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  draggable={false}
                />
              </div>

              <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400 transition-colors duration-300 group-hover/card:text-[#0E537A]">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scoped keyframes for the marquee. Duration scales with the
          number of cards so speed stays constant if you add partners. */}
     <style>{`
  @keyframes marquee-scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  .marquee-container {
    overflow: hidden;
    -webkit-mask-image: linear-gradient(
      to right,
      transparent,
      black 8%,
      black 92%,
      transparent
    );
    mask-image: linear-gradient(
      to right,
      transparent,
      black 8%,
      black 92%,
      transparent
    );
  }

  .marquee-track {
    display: flex;
    width: max-content;
    animation: marquee-scroll ${partners.length * 4}s linear infinite;
    will-change: transform;
  }

  .marquee-container:hover .marquee-track {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .marquee-track {
      animation: none;
    }
  }
`}</style>
    </section>
  );
}