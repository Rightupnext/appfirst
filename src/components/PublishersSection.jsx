import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Tilt from "react-parallax-tilt";

const PublishersSection = () => {
  const { t } = useTranslation();

  const cards = [
    {
      key: "programmatic",
      image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784274487/7_%D1%84%D1%80%D0%B0%D0%B7_%D0%B4%D0%BB%D1%8F_%D1%82%D0%BE%D1%80%D0%B3%D0%B0_%D0%B7%D0%B0_%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B8%D1%80%D1%83_%D0%B1%D0%B5%D0%B7_%D0%BA%D0%BE%D0%BD%D1%84%D0%BB%D0%B8%D0%BA%D1%82%D0%BE%D0%B2_qs4gfp.jpg",
    },
    {
      key: "payouts",
      image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784626413/istockphoto-1080436866-612x612_y4nd8w.jpg",
    },
    {
      key: "reports",
      image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784274680/download_41_q26jxk.jpg",
    },
    {
      key: "integration",
      image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784274776/download_42_xgzqmg.jpg",
    },
    {
      key: "exposure",
      image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784275200/Dimensions_of_Globalisation_clpto2.jpg",
    },
    {
      key: "rate",
      image: "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784278534/MANAGEMENT_CONSULTING_OFFICE_FOR_RENTAL_CAR_COMPANIES_xsc9uw.jpg",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-24 mt-10">

      <div className="absolute -top-40 left-0 h-96 w-96 rounded-full bg-cyan-400/30 blur-[150px]"/>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[150px]"/>

      <div className="relative max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center text-white"
        >
          {t("publish.title", "Publishers")}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center text-cyan-100 max-w-2xl mx-auto mt-5 text-lg"
        >
          {t("publish.subtitle", "Grow your revenue with premium advertisers, seamless integrations, transparent reporting and industry-leading payouts.")}
        </motion.p>

        <div className="grid gap-10 mt-20 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <Tilt
                glareEnable={true}
                glareMaxOpacity={0.25}
                glareColor="#ffffff"
                tiltMaxAngleX={12}
                tiltMaxAngleY={12}
                perspective={1200}
                transitionSpeed={1500}
                scale={1.03}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 min-h-[450px] flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500 group-hover:shadow-cyan-400/40">

                  {/* Shine */}
                  <div className="absolute -left-32 top-0 h-full w-16 rotate-12 bg-white/20 blur-xl group-hover:left-[130%] transition-all duration-[1600ms]"/>

                  {/* Image */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative mx-auto mb-8 flex h-48 w-full max-w-[240px] items-center justify-center"
                  >
                    <div className="absolute inset-0 rounded-3xl bg-cyan-400/20 blur-2xl group-hover:bg-cyan-300/30 transition-all duration-500"/>
                    <img
                      src={item.image}
                      alt={t(`publish.${item.key}.head`)}
                      className="relative z-10 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </motion.div>

                  <h3 className="mt-8 text-center text-2xl font-bold text-white">
                    {t(`publish.${item.key}.head`)}
                  </h3>

                  <p className="mt-5 flex-1 text-center leading-7 text-cyan-100">
                    {t(`publish.${item.key}.desc`, "")}
                  </p>

                  <div className="absolute inset-0 rounded-3xl ring-2 ring-cyan-300/40 opacity-0 group-hover:opacity-100 transition duration-500"/>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PublishersSection;