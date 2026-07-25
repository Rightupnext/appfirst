import React from "react";
import { useTranslation } from "react-i18next";
import banner from "../assets/banner.png";
import Smbanner from "../assets/sm-banner.png";
import mob from "../assets/mob.png";
import mob1 from "../assets/mob1.png"; // new mob1 image
import { motion } from "framer-motion";

export default function Banner() {
  const { t } = useTranslation();

  return (
    <section className="relative w-full flex flex-col md:flex-row items-center justify-center">
      {/* Banner Image full width */}
      <section className="relative w-full overflow-hidden h-[450px] sm:h-[500px] md:h-auto">
        {/* Default banner (hidden on sm, shown md+) */}
        <img
          src={banner}
          alt="Mobile Advertising"
          className="
            w-full 
            rounded-[1%] 
            object-cover 
            h-full 
            hidden sm:block
          "
        />

        {/* Small-screen banner (visible only on xs / below sm) */}
        <img
          src={Smbanner}
          alt="Mobile Advertising Small"
          className="
            mt-2
            w-full 
            rounded-[1%] 
            object-cover 
            h-full 
            sm:hidden
          "
        />

        {/* Floating text (top-right) */}
        <div
          className="
            absolute top-8 right-8 z-20 
            text-right max-w-md 
          "
        >
          <h1 className="text-3xl sm:text-xl md:text-3xl lg:text-7xl font-extrabold py-2 px-2  text-[#ffffff] drop-shadow-lg text-left">
            {t("banner.title")}
          </h1>
          <p className="mt-2 text-base sm:text-lg lg:text-xl px-2 text-[#ffffff] font-medium drop-shadow-md text-left">
            {t("banner.subtitle")}
          </p>
        </div>

        {/* Mobile image — visible only md+ */}
        <motion.img
          src={mob}
          alt="Mobile"
          className="
            absolute 
            hidden md:block   /* show only on md+ */
            w-[400px] 
            lg:w-[500px] 
            xl:w-[550px] 
            bottom-10 left-6
            lg:bottom-10 lg:left-8
            xl:bottom-8 xl:left-25
          "
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Mobile image for <md (xs + sm) */}
        <motion.img
          src={mob1}
          alt="Mobile Small"
          className="
            absolute 
            block md:hidden  /* show only below md */
            w-[350px] sm:w-[400px]
            bottom-0 left-1/2 -translate-x-1/2
          "
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </section>
    </section>
  );
}
