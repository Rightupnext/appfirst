import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const SmartCTASection = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    return (
        <section className="relative overflow-hidden bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-14 sm:py-16 lg:py-20">

            <style>{`
                @keyframes floatY {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-18px); }
                }
                @keyframes fadeUp {
                    0% { opacity: 0; transform: translateY(24px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .anim-float { animation: floatY 5s ease-in-out infinite; }
                .anim-float-slow { animation: floatY 7s ease-in-out infinite; animation-delay: 1s; }
                .anim-fade-up { animation: fadeUp 0.7s ease-out both; }
                .delay-1 { animation-delay: 0.15s; }
                .delay-2 { animation-delay: 0.3s; }
                .delay-3 { animation-delay: 0.45s; }
            `}</style>

            {/* Background blobs */}
            <div className="absolute -left-32 top-10 h-[320px] w-[320px] rounded-full bg-white/5 blur-3xl anim-float" />
            <div className="absolute bottom-0 right-0 h-[280px] w-[280px] rounded-full bg-[#18A8B7]/30 blur-3xl anim-float-slow" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">

                {/* Centered copy */}
                <div className="flex flex-col items-center text-center">

                    <span className="anim-fade-up inline-flex rounded-full bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white backdrop-blur-sm">
                        🚀 {t("smartcta.circle_title")}
                    </span>

                    <h2 className="anim-fade-up delay-1 mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl">
                        {t("smartcta.title1")}
                        <br />
                        {t("smartcta.title2")}
                    </h2>

                    <p className="anim-fade-up delay-2 mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-white/80 max-w-xl">
                        {t("smartcta.description")}
                    </p>

                    <div className="anim-fade-up delay-3 mt-8">
                        <button
                            onClick={() => navigate("/contact")}
                            className="rounded-xl bg-white px-6 sm:px-8 py-3 sm:py-4 font-semibold text-[#0E537A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#f16d6b] hover:text-white hover:shadow-xl"
                        >
                            {t("smartcta.primary_button")}
                        </button>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default SmartCTASection;