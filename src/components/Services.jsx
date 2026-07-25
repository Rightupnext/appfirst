import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import AnimatedCard from "./AnimatedCard";
import FloatingBackground from "./FloatingBackground";

const services = [
  {
    key: "user_acquisition",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784629964/istockphoto-2210688897-612x612_lmqxwz.jpg",
  },
  {
    key: "performance_marketing",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784630100/istockphoto-1465188429-612x612_iqijdr.jpg",
  },
  {
    key: "retargeting",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784630456/istockphoto-1221653064-612x612_vdesfj.jpg",
  },
  {
    key: "branding",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784630642/E11YSZP_kyv7k5.avif",
  },
  {
    key: "programmatic",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784630733/istockphoto-2068114226-612x612_w9x0nr.jpg",
  },
  {
    key: "lead_generation",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784630870/istockphoto-1699670758-612x612_i3acx4.jpg",
  },
  {
    key: "smm",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784631046/istockphoto-1334759795-612x612_zwi1dm.jpg",
  },
  {
    key: "influencer",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784631340/istockphoto-1180547343-612x612_jmu2qo.jpg",
  },
];

export default function Services() {
  const { t } = useTranslation();

  return (
    <section className="relative py-24 bg-gradient-to-br from-[#0E537A] via-[#0E537A] to-[#FD5C58] overflow-hidden">
      <FloatingBackground />
      {/* Background Blobs */}
      <div className="absolute -top-40 left-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-orange-200/30 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold text-sm">
            {t("services.title", "OUR SERVICES")}
          </span>
{/* 
          <h2 className="mt-6 text-5xl font-extrabold text-white">
            {t("services.heading_part1", "Grow Faster With")}
            <span className="block text-white">
              {t("services.heading_part2", "Digital Marketing")}
            </span>
          </h2> */}
{/* 
          <p className="max-w-2xl mx-auto mt-6 text-white/85 leading-8">
            {t(
              "services.description",
              "We help businesses scale through performance marketing, branding, social media strategies and customer acquisition."
            )}
          </p> */}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-stretch">
          {services.map((service, index) => (
            <AnimatedCard key={service.key} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}