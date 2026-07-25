import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

const Hawkview = () => {
  const { t } = useTranslation();

  return (
    <section className="relative mt-8 lg:mt-20 mt-20 overflow-hidden bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-14 sm:py-16 lg:py-20">
      <style>{`
@keyframes slideLeft{
0%{ opacity:0; transform:translateX(-80px); }
100%{ opacity:1; transform:translateX(0); }
}
@keyframes slideRight{
0%{ opacity:0; transform:translateX(80px); }
100%{ opacity:1; transform:translateX(0); }
}
@keyframes float{
0%,100%{ transform:translateY(0px); }
50%{ transform:translateY(-15px); }
}
@keyframes glow{
0%,100%{ box-shadow:0 0 0 rgba(0,255,255,.3); }
50%{ box-shadow:0 0 40px rgba(0,255,255,.45); }
}
.left-panel{ animation:slideLeft 1s ease; }
.right-panel{ animation:slideRight 1s ease .2s both; }
.logo-box{ animation:float 5s ease-in-out infinite,glow 4s ease infinite; }
`}</style>

      {/* Background Blur */}
      <div className="absolute -top-24 -left-24 w-64 h-64 sm:w-80 sm:h-80 lg:w-[500px] lg:h-[500px] bg-cyan-400/20 rounded-full blur-[80px] lg:blur-[120px]" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 sm:w-80 sm:h-80 lg:w-[500px] lg:h-[500px] bg-blue-300/20 rounded-full blur-[80px] lg:blur-[120px]" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-16 items-center">

          {/* LEFT SIDE */}
          <div className="left-panel order-2 lg:order-1 relative flex justify-center lg:justify-start">
            <div className="w-full max-w-[280px] lg:max-w-[320px] text-center lg:text-left lg:sticky lg:top-28">

              {/* Logo */}
              <div className="flex justify-center lg:justify-start">
                <div className="logo-box w-60 h-16  sm:h-full sm:w-full rounded-3xl overflow-hidden bg-white/95 shadow-2xl">
                  <img
                    src="https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784707282/SMALL_SCREEN_ecgkgy.png"
                    alt="SmallScreen DSP"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Title */}
              <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                {t("hawkview.title")}
              </h2>

              {/* Subtitle */}
              <p className="mt-3 text-base sm:text-lg text-cyan-200 leading-relaxed">
                {t("hawkview.subtitle")}
              </p>

              {/* Divider */}
              <div className="mt-6 flex justify-center lg:justify-start">
                <div className="h-[2px] w-20 sm:w-28 bg-gradient-to-r from-cyan-400 to-transparent"></div>
              </div>

              {/* Tag */}
              <p className="mt-6 text-xs sm:text-sm uppercase tracking-[3px] sm:tracking-[6px] text-cyan-100">
                {t("hawkview.tag")}
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="right-panel order-1 lg:order-2 text-center lg:text-left">
            <div className="inline-flex rounded-full border border-cyan-400/30 bg-white/10 backdrop-blur-xl px-4 sm:px-5 py-2">
              <span className="text-cyan-100 font-semibold tracking-wider sm:tracking-widest uppercase text-[10px] sm:text-xs">
                {t("hawkview.badge")}
              </span>
            </div>

            <h1 className="mt-6 lg:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black leading-tight text-white">
              {t("hawkview.heading1")}
              <span className="block mt-2 sm:mt-3 bg-gradient-to-r from-cyan-300 via-white to-cyan-300 bg-clip-text text-transparent">
                {t("hawkview.heading2")}
              </span>
            </h1>

            <p className="mt-6 lg:mt-10 max-w-3xl mx-auto lg:mx-0 text-base sm:text-lg leading-7 sm:leading-9 text-slate-200">
              {t("hawkview.description")}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hawkview;