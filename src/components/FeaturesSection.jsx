import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";

const FEATURES = [
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784638362/istockphoto-2201586500-612x612_bxwv1p.jpg",
    title: "features.items.0.title",
    description: "features.items.0.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784638280/istockphoto-1392728720-612x612_hjhwsn.jpg",
    title: "features.items.1.title",
    description: "features.items.1.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784638571/istockphoto-1199430263-612x612_ykgb9l.jpg",
    title: "features.items.2.title",
    description: "features.items.2.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784638632/istockphoto-1322791778-612x612_geqddp.jpg",
    title: "features.items.3.title",
    description: "features.items.3.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784638719/istockphoto-1351396031-612x612_inmtzu.jpg",
    title: "features.items.4.title",
    description: "features.items.4.description",
  },
  {
    image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784638930/ChatGPT_Image_Jul_21_2026_06_32_03_PM_ph47ao.png",
    title: "features.items.5.title",
    description: "features.items.5.description",
  },
];

export default function FeaturesSection() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll(".feature-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-[#eefcff] via-white to-[#eefcff]">

      {/* Animation */}
      <style>{`
        @keyframes fadeLeft{
          from{ opacity:0; transform:translateX(-80px); }
          to{ opacity:1; transform:translateX(0); }
        }
        @keyframes fadeRight{
          from{ opacity:0; transform:translateX(80px); }
          to{ opacity:1; transform:translateX(0); }
        }
        @keyframes float{
          0%,100%{ transform:translateY(0px); }
          50%{ transform:translateY(-14px); }
        }
        @keyframes rotateBlob{
          from{ transform:rotate(0deg); }
          to{ transform:rotate(360deg); }
        }
        .feature-card{
          opacity:0;
          transform:translateY(60px) scale(.95);
          transition:all .9s cubic-bezier(.22,1,.36,1);
        }
        .feature-card.show{
          opacity:1;
          transform:translateY(0) scale(1);
        }
        .feature-card:hover{
          transform:translateY(-8px) scale(1.02);
        }
        @media (min-width: 1024px){
          .feature-card{
            transform:translateY(100px) scale(.92);
          }
          .feature-card.show{
            transform:translateY(0) scale(1);
          }
          .feature-card:hover{
            transform:translateY(-12px) scale(1.03);
          }
          .feature-card.left{
            transform:translateX(-120px);
          }
          .feature-card.right{
            transform:translateX(120px);
          }
          .feature-card.left.show,
          .feature-card.right.show{
            transform:translateX(0);
          }
        }

        .floating{
          animation:float 5s ease-in-out infinite;
        }

        .blob{
          animation:rotateBlob 25s linear infinite;
        }
      `}</style>

      {/* Background */}
      <div className="absolute -top-32 -left-32 w-64 h-64 sm:w-80 sm:h-80 lg:w-[500px] lg:h-[500px] rounded-full bg-cyan-300/20 blur-[60px] sm:blur-[90px] lg:blur-[120px] blob" />
      <div className="absolute bottom-0 right-0 w-56 h-56 sm:w-72 sm:h-72 lg:w-[420px] lg:h-[420px] rounded-full bg-blue-300/20 blur-[60px] sm:blur-[90px] lg:blur-[120px] blob" />

      {/* Header */}
<div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">

  <span className="inline-flex px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold uppercase tracking-[2px] sm:tracking-[4px] text-xs sm:text-sm">
    {t("features.eyebrow")}
  </span>

  <h2 className="mt-6 sm:mt-8 text-3xl sm:text-4xl lg:text-6xl font-black text-slate-900 leading-tight">
    {t("features.heading")}
  </h2>

</div>

      {/* Cards */}
      <div
        ref={sectionRef}
        className="relative z-10 max-w-7xl mx-auto mt-14 sm:mt-16 lg:mt-24 px-4 sm:px-6 space-y-16 sm:space-y-20 lg:space-y-32"
      >

        {FEATURES.map((item, index) => {

          const reverse = index % 2 === 1;

          return (

            <div
              key={index}
             className={`
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  gap-10
                  sm:gap-12
                  lg:gap-16
                  items-center
                  ${
                    reverse
                      ? "md:[&>*:first-child]:order-2"
                      : ""
                  }
            `}
            >

              {/* Image */}
              <div
                className={`feature-card w-full ${
                  reverse ? "right" : "left"
                }`}
              >
                <div className="relative floating w-full">

                  {/* Responsive Image Card */}
                  <div
                    className="
                      relative
                      w-full
                      overflow-hidden
                      rounded-2xl
                      sm:rounded-3xl
                      bg-white
                      border border-slate-200
                      shadow-xl
                      sm:shadow-2xl
                      aspect-[4/3]
                      sm:aspect-[16/10]
                      lg:aspect-[16/10]
                    "
                  >
                    <img
                      src={item.image}
                      alt={t(item.title)}
                      loading="lazy"
                      className="
                        absolute
                        inset-0
                        w-full
                        h-full
                        object-contain
                        p-2
                        sm:p-3
                        lg:p-4
                        transition-transform
                        duration-700
                        hover:scale-105
                      "
                    />
                  </div>

                  {/* Decorative Circles */}
                  <div
                    className="
                      absolute
                      -top-3
                      -left-3
                      sm:-top-5
                      sm:-left-5
                      lg:-top-6
                      lg:-left-6
                      w-7
                      h-7
                      sm:w-10
                      sm:h-10
                      lg:w-12
                      lg:h-12
                      rounded-full
                      bg-cyan-500
                    "
                  />

                  <div
                    className="
                      absolute
                      -bottom-2
                      -right-2
                      sm:bottom-3
                      sm:right-3
                      lg:bottom-5
                      lg:right-5
                      w-5
                      h-5
                      sm:w-7
                      sm:h-7
                      lg:w-8
                      lg:h-8
                      rounded-full
                      bg-cyan-300
                    "
                  />

                </div>
              </div>

              {/* Content */}
              <div
                className={`${
                  reverse ? "feature-left" : "feature-right"
                }`}
              >
                <span className="text-cyan-600 uppercase tracking-[3px] sm:tracking-[5px] font-semibold text-sm sm:text-base">
                  0{index + 1}
                </span>

                <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
                  {t(item.title)}
                </h3>

                <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-9 text-slate-600">
                  {t(item.description)}
                </p>

                {/* 
                <button className="group mt-10 inline-flex items-center gap-3 font-semibold text-cyan-700">
                  {t("features.learn")}
                  <ArrowUpRight
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={20}
                  />
                </button> 
                */}

              </div>

            </div>

          );

        })}

      </div>

    </section>
  );
}