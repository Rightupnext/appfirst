import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CARD_ACTIONS = [
  {
    initial: { opacity: 0, rotateY: -75, x: -60 },
    animate: { opacity: 1, rotateY: 0, x: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
  {
    initial: { opacity: 0, y: 90, scale: 0.7 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { type: "spring", stiffness: 110, damping: 12 },
  },
  {
    initial: { opacity: 0, rotate: -12, x: 70, scale: 0.85 },
    animate: { opacity: 1, rotate: 0, x: 0, scale: 1 },
    transition: { duration: 0.75, ease: "easeOut" },
  },
  {
    initial: { opacity: 0, rotateY: 75, x: 60 },
    animate: { opacity: 1, rotateY: 0, x: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
  {
    initial: { opacity: 0, y: 50, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.7, ease: "easeOut" },
  },
];

const AdvertisersTimeline = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const TIMELINE_ITEMS = [
    {
      id: "dsp-traffic",
      label: t("advertisement.step1", "DSP Traffic"),
      image:
        "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784631810/istockphoto-501389848-612x612_byot0m.jpg",
    },
    {
      id: "direct-media-buyers",
      label: t("advertisement.step2", "Direct Media Buyers"),
      image:
        "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784632032/istockphoto-2250725972-612x612_m699tv.jpg",
    },
    {
      id: "audience-segmentation",
      label: t(
        "advertisement.step3",
        "Precise Targeting with Audience Segmentation"
      ),
      image:
        "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784632132/istockphoto-2286334470-612x612_rdtxf1.jpg",
    },
    {
      id: "real-time-optimization",
      label: t("advertisement.step4", "Real-Time Optimization"),
      image:
        "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784632225/istockphoto-2210552651-612x612_uzhbxo.jpg",
    },
    {
      id: "brand-safety",
      label: t("advertisement.step5", "Brand Safety"),
      image:
        "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784632309/istockphoto-1468423579-612x612_upvur9.jpg",
    },
  ];

  return (
    <section className="relative mt-10 overflow-hidden bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-24 px-6">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center text-4xl md:text-5xl font-bold text-white mb-20"
      >
        {t("advertisement.title", "Advertisers")}
      </motion.h1>

      <div className="relative max-w-7xl mx-auto">
        {/* Center Timeline Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 rounded-full bg-white/30"></div>

        <div className="space-y-20">
          {TIMELINE_ITEMS.map((item, index) => {
            const left = index % 2 === 0;
            const action = CARD_ACTIONS[index % CARD_ACTIONS.length];

            return (
              <div
                key={item.id}
                style={{ perspective: 1200 }}
                className={`relative flex items-center min-h-[360px] ${
                  left ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Timeline Circle */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                  <div className="w-8 h-8 rounded-full bg-[#FD5C58] border-4 border-white shadow-xl"></div>
                </div>

                {/* Connector */}
                {left ? (
                  <div className="hidden md:block absolute left-1/2 top-1/2 h-[3px] w-[calc(50%-16px)] -translate-y-1/2 bg-white/30"></div>
                ) : (
                  <div className="hidden md:block absolute right-1/2 top-1/2 h-[3px] w-[calc(50%-16px)] -translate-y-1/2 bg-white/30"></div>
                )}

                {/* Clickable Card */}
               <motion.div
                  initial={action.initial}
                  whileInView={action.animate}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={action.transition}
                  whileHover={{ y: -10, scale: 1.04 }}
                  onClick={() => navigate(item.path)}
                  style={{ transformStyle: "preserve-3d" }}
                  className={`relative z-10 w-full md:w-[46%] bg-white shadow-2xl overflow-hidden ${
                    left
                      ? "rounded-tr-[90px] rounded-bl-[90px]"
                      : "rounded-tl-[90px] rounded-br-[90px]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-64 object-cover"
                  />

                  <div className="p-8">
                    <h2 className="text-2xl font-bold text-[#0E537A]">
                      {item.label}
                    </h2>

                    <p className="mt-4 text-gray-600 leading-7">
                      {t(
                        "advertisement.card_desc",
                        "Reach the right audience through intelligent mobile advertising and maximize campaign performance."
                      )}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AdvertisersTimeline;