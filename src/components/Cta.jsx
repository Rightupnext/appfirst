import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const CTA = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] px-6 lg:px-10 pb-24">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-[#1B6CA8] via-[#155E75] to-[#0E537A] py-20 px-8 text-center relative overflow-hidden shadow-2xl">

        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"/>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#FD5C58]/30 rounded-full blur-3xl"/>

        <div className="relative">
          <p className="flex items-center justify-center gap-2 text-white text-xs font-semibold tracking-widest uppercase mb-4">
            <span >/</span>
            {t("cta.eyebrow", "Let's Work Together")}
            <span>/</span>
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6 max-w-2xl mx-auto">
            {t("cta.title", "We help Mobile App Owners Acquire New Users")}
          </h2>

          {/* <p className="text-white/90 max-w-lg mx-auto mb-9 leading-relaxed">
            {t("cta.description", "Not just that, We also help you to increase revenue and scale your business.")}
          </p> */}

        <Link
  to="/contact"
  className="inline-flex items-center justify-center px-9 py-3.5 rounded-full text-sm font-semibold text-[#0E537A] bg-white hover:bg-[#FD5C58] hover:text-white hover:scale-105 transition-all duration-300 shadow-lg"
>
  {t("cta.button", "Contact Us")}
</Link>
        </div>

      </div>
    </section>
  );
};

export default CTA;