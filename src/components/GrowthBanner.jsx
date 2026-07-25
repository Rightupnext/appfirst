import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Users, Target } from "lucide-react";

const GrowthBanner = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0E537A] via-[#124F70] to-[#FD5C58] py-14 sm:py-16 lg:py-24 px-4 sm:px-6">

      {/* Background */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[300px] sm:w-[400px] lg:w-[500px] h-[300px] sm:h-[400px] lg:h-[500px] rounded-full bg-white/10"
      />

      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute right-0 bottom-0 w-40 sm:w-60 lg:w-80 h-40 sm:h-60 lg:h-80 rounded-full bg-white/10"
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl lg:rounded-[60px] border border-white/20 bg-white/10 backdrop-blur-xl p-6 sm:p-8 lg:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* CONTENT */}
            <div className="text-center lg:text-left">

              <motion.span
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex px-4 py-2 rounded-full bg-white/20 text-white text-xs sm:text-sm"
              >
                🚀 {t(
                  "growthbanner.badge",
                  "Performance Marketing Platform"
                )}
              </motion.span>

              <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                {t("growthbanner.title1", "Scale Your")}
                <br />
                <span className="text-[#FFD5D3]">
                  {t("growthbanner.title2", "Mobile Growth")}
                </span>
                <br />
                {t("growthbanner.title3", "Faster")}
              </h1>

              <p className="mt-6 text-white/90 text-base sm:text-lg leading-7 max-w-xl mx-auto lg:mx-0">
                {t(
                  "growthbanner.description",
                  "Connect with millions of users using intelligent targeting, AI powered optimization and transparent advertising solutions."
                )}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-10">

                <div className="flex flex-col items-center lg:items-start text-white">
                  <Users size={30} />
                  <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                    10M+
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80">
                    {t("growthbanner.stat1", "Users")}
                  </p>
                </div>

                <div className="flex flex-col items-center lg:items-start text-white">
                  <Target size={30} />
                  <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                    99%
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80">
                    {t("growthbanner.stat2", "Targeting")}
                  </p>
                </div>

                <div className="flex flex-col items-center lg:items-start text-white">
                  <BarChart3 size={30} />
                  <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                    5X
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80">
                    {t("growthbanner.stat3", "Growth")}
                  </p>
                </div>

              </div>
            </div>

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1 }}
              className="relative flex justify-center order-first lg:order-last"
            >

              <div className="absolute w-64 sm:w-80 lg:w-[420px] h-64 sm:h-80 lg:h-[420px] rounded-full bg-white/20 blur-3xl" />

              <motion.img
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                src="https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784197295/TOP_10_DIGITAL_MARKETING_TRENDS_TO_WATCH_IN_2026_cxcsta.jpg"
                alt="Growth"
                className="relative z-10 w-full max-w-xs sm:max-w-md lg:max-w-xl rounded-2xl lg:rounded-[40px] shadow-2xl object-cover"
              />

            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GrowthBanner;