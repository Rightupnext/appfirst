import React from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Ecosystem = () => {
  const { t } = useTranslation();

  const PATHS = [
    {
      titleKey: "ecosystem.advertisers_title",
      descKey: "ecosystem.advertisers_desc",
      taglineKey: "ecosystem.advertisers_tagline",
      points: [
        t("ecosystem.adv_point1", "Get promoted by direct app publishers"),
        t("ecosystem.adv_point2", "Pay only for qualified traffic"),
        t("ecosystem.adv_point3", "Detailed statistics and analytics"),
        t("ecosystem.adv_point4", "Fraud protection with advanced traffic analysis tools"),
      ],
      highlight: true,
    },
    {
      titleKey: "ecosystem.publishers_title",
      descKey: "ecosystem.publishers_desc",
      taglineKey: "ecosystem.publishers_tagline",
      points: [
        t("ecosystem.pub_point1", "Premium campaigns & high converting offers"),
        t("ecosystem.pub_point2", "Dedicated account managers"),
        t("ecosystem.pub_point3", "Exclusive advertising verticals"),
        t("ecosystem.pub_point4", "Multiple payment gateways"),
      ],
      highlight: false,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0E537A] via-[#123F5B] to-[#FD5C58] py-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"/>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-white uppercase tracking-[5px] text-xs font-semibold mb-5">
            {t("ecosystem.eyebrow", "Fuel Your Journey")}
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            {t("ecosystem.title1", "Choose Your")}
            <span className="block text-[#FFD3D0]">{t("ecosystem.title2", "Performance Path")}</span>
          </h2>
          <p className="text-white/85 mt-6 leading-8">
            {t("ecosystem.subtitle", "Take control of your advertising growth or maximize your revenue with powerful monetization solutions.")}
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto"
        >
          {PATHS.map((path, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className={`relative rounded-[35px] p-10 backdrop-blur-xl border transition-all duration-500 group ${
                path.highlight ? "bg-white/15 border-white/30 shadow-2xl" : "bg-white/10 border-white/20"
              }`}
            >
              <span className="absolute right-8 top-5 text-8xl font-black text-white/5">0{index + 1}</span>

              <h3 className="relative text-3xl font-black text-white mb-4">{t(path.titleKey)}</h3>
              <p className="text-white leading-7 mb-6">{t(path.descKey)}</p>

              <div className="inline-block px-4 py-2 rounded-full bg-white/10 text-[#FFD3D0] font-bold text-sm mb-8">
                {t(path.taglineKey)}
              </div>

              <ul className="space-y-5">
                {path.points.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 shrink-0">
                      <Check size={14} className="text-white"/>
                    </span>
                    <span className="text-white text-sm leading-6">{point}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="absolute bottom-0 left-10 right-10 h-1 bg-gradient-to-r from-cyan-400 to-pink-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full"/>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Ecosystem;