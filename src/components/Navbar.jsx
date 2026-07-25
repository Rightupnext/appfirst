import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const navItems = [
    { key: "home", link: "/" },
    { key: "advertisers", link: "/advertisers" },
    { key: "publishers", link: "/publishers" },
    { key: "dsp", link: "/hawkview-dsp" },
    { key: "contact", link: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header
      className="
      fixed top-0 left-0 w-full z-50
      transition-all duration-500 bg-white"
    >
      <div className="max-w-full mx-5 my-1">
        <div
          className={`
          flex items-center justify-between
          transition-all duration-500
          ${scrolled ? "h-20" : "h-24"}
          `}
        >
          {/* LOGO */}
         <div className="mr-27">
        <button
          onClick={() => handleNavigate("/")}
          className="flex items-center justify-center h-20"
        >
          <img
            src="https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784178176/APPFIRST_tx6aeg.png"
            alt="APPFIRST"
            className="h-16  object-contain cursor-pointer"
          />
        </button>
        </div> 

          {/* DESKTOP MENU */}
          <nav className="hidden lg:flex items-center gap-10 ">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavigate(item.link)}
                className="
                cursor-pointer
                relative
                text-black/85
                font-medium
                tracking-wide
                transition-all
                duration-300
                hover:text-blue-500
                group
                "
              >
                {t(`navbar.${item.key}`)}

                <span
                  className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  -bottom-2
                  h-[2px]
                  w-0
                  bg-[#FD5C58]
                  rounded-full
                  transition-all
                  duration-300
                  group-hover:w-full
                  "
                />
              </button>
            ))}
          </nav>

          {/* LANGUAGE TOGGLE BUTTON */}
          <button
            onClick={() => i18n.changeLanguage(i18n.language === "en" ? "zh" : "en")}
            className="
            hidden lg:block
            px-7 py-3
            rounded-full
            bg-[#3b9ad1]
            text-white
            font-semibold
            shadow-lg
            hover:bg-[#FD5C58]
            hover:text-white
            hover:scale-105
            transition-all
            cursor-pointer
            "
          >
            {i18n.language === "en" ? "ZH" : "EN"}
          </button>

          {/* MOBILE ICON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-black/85"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`
          lg:hidden
          overflow-hidden
          transition-all
          duration-500
          ${
            isOpen
              ? "max-h-[500px] opacity-100 pb-6 "
              : "max-h-0 opacity-0"
          }
          `}
        >
          <div
            className="
            mt-2
            rounded-2xl
            bg-white/10
            backdrop-blur-xl
            border
            border-white/20
            p-6
            flex
            flex-col
            gap-5
            "
          >
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavigate(item.link)}
                className="
                text-left
                text-black/85
                font-medium
                hover:text-blue-500
                hover:translate-x-2
                transition-all
                "
              >
                {t(`navbar.${item.key}`)}
              </button>
            ))}

            {/* <button
              onClick={() => handleNavigate("/contact")}
              className="
              mt-3
              rounded-full
              bg-[#3b9ad1]
              text-white
              py-3
              font-semibold
              hover:bg-[#FD5C58]
              hover:text-white
              transition-all
              text-center
              "
            >
              {t("navbar.get_started", "Get Started")}
            </button> */}

            {/* Mobile Language Selector */}
            <button
              onClick={() => i18n.changeLanguage(i18n.language === "en" ? "zh" : "en")}
              className="
              rounded-full
              bg-[#3b9ad1]
              text-black
              py-3
              font-semibold
              hover:bg-red-800
              transition-all
              "
            >
              {i18n.language === "en" ? "中文 (ZH)" : "English (EN)"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;