import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function AnimatedCard({ service, index }) {
  const { t } = useTranslation();

  const title = t(`services.items.${service.key}.title`, service.title);
  const description = t(`services.items.${service.key}.desc`, service.description);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      className="group h-full"
    >
      <div className="h-full flex flex-col rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500">

        {/* Image */}
        <div className="relative h-56 overflow-hidden shrink-0">
          <img
            src={service.image}
            alt={title}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t via-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            {title}
          </h3>

          <p className="text-black text-sm leading-7">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}