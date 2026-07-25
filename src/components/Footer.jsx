import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

const SOCIAL_LINKS = [
  // {
  //   name: "Facebook",
  //   link: "#",
  //   icon: <path d="M13.5 9H15V6.5h-1.5C11.57 6.5 10 8.07 10 10v1.5H8V14h2v6h2.5v-6h2l.5-2.5h-2.5V10c0-.55.45-1 1-1Z" />,
  // },
  // {
  //   name: "Twitter",
  //   link: "#",
  //   icon: <path d="M21 6.4c-.62.27-1.28.46-1.98.55a3.4 3.4 0 0 0 1.5-1.9c-.67.4-1.4.68-2.2.84a3.47 3.47 0 0 0-5.9 3.16A9.84 9.84 0 0 1 5.2 5.6a3.46 3.46 0 0 0 1.07 4.63 3.43 3.43 0 0 1-1.57-.43v.04a3.47 3.47 0 0 0 2.78 3.4 3.5 3.5 0 0 1-1.56.06 3.47 3.47 0 0 0 3.24 2.41A6.96 6.96 0 0 1 4 17.16a9.8 9.8 0 0 0 5.3 1.56c6.36 0 9.84-5.27 9.84-9.84l-.01-.45c.68-.48 1.26-1.08 1.72-1.77l.15-.26Z" />,
  // },
  // {
  //   name: "Instagram",
  //   link: "#",
  //   icon: <path d="M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5Zm0 5.75A2.25 2.25 0 1 1 12 9.75a2.25 2.25 0 0 1 0 4.5ZM16.9 6.1a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0ZM12 5.6c2.4 0 2.68.01 3.63.05.87.04 1.34.19 1.66.31.42.16.71.35 1.02.66.31.31.5.6.66 1.02.12.32.27.79.31 1.66.04.95.05 1.23.05 3.63s-.01 2.68-.05 3.63c-.04.87-.19 1.34-.31 1.66-.16.42-.35.71-.66 1.02-.31.31-.6.5-1.02.66-.32.12-.79.27-1.66.31-.95.04-1.23.05-3.63.05s-2.68-.01-3.63-.05c-.87-.04-1.34-.19-1.66-.31a2.76 2.76 0 0 1-1.02-.66 2.76 2.76 0 0 1-.66-1.02c-.12-.32-.27-.79-.31-1.66C5.68 14.68 5.67 14.4 5.67 12s.01-2.68.05-3.63c.04-.87.19-1.34.31-1.66.16-.42.35-.71.66-1.02.31-.31.6-.5 1.02-.66.32-.12.79-.27 1.66-.31.95-.04 1.23-.05 3.63-.05M12 4c-2.44 0-2.75.01-3.71.05-.96.05-1.61.2-2.18.42a4.4 4.4 0 0 0-1.6 1.04A4.4 4.4 0 0 0 3.47 7.1c-.22.57-.37 1.22-.42 2.18C3 10.25 3 10.56 3 13s.01 2.75.05 3.71c.05.96.2 1.61.42 2.18.23.6.53 1.1 1.04 1.6.5.51 1 .82 1.6 1.04.57.22 1.22.37 2.18.42.96.04 1.27.05 3.71.05s2.75-.01 3.71-.05c.96-.05 1.61-.2 2.18-.42a4.4 4.4 0 0 0 1.6-1.04 4.4 4.4 0 0 0 1.04-1.6c.22-.57.37-1.22.42-2.18.04-.96.05-1.27.05-3.71s-.01-2.75-.05-3.71c-.05-.96-.2-1.61-.42-2.18a4.4 4.4 0 0 0-1.04-1.6 4.4 4.4 0 0 0-1.6-1.04c-.57-.22-1.22-.37-2.18-.42C14.75 4.01 14.44 4 12 4Z" />,
  // },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/company/app1st/",
    icon: <path d="M6.94 8.5H4.56V19h2.38V8.5ZM5.75 4.5a1.38 1.38 0 1 0 0 2.75 1.38 1.38 0 0 0 0-2.75ZM19.5 19h-2.38v-5.5c0-1.3-.02-2.98-1.82-2.98-1.83 0-2.11 1.43-2.11 2.88V19H10.8V8.5h2.28v1.43h.03c.32-.6 1.1-1.24 2.26-1.24 2.42 0 2.87 1.6 2.87 3.67V19Z" />,
  },
  // {
  //   name: "Skype",
  //   link: "#",
  //   icon: <path d="M12 2a10 10 0 0 0-9.53 13.03A4.5 4.5 0 0 0 8.97 21.5 10 10 0 1 0 12 2ZM12 17c-2.87 0-4.6-1.28-5-2.98a1.1 1.1 0 0 1 1.9-.98c.35.85 1.42 1.66 3.1 1.66 1.42 0 2.6-.5 2.6-1.42 0-.86-.9-1.16-2.55-1.53l-1.02-.23C8.9 11.1 7.4 10.3 7.4 8.4c0-2.06 1.98-3.3 4.4-3.3 2.2 0 3.85.98 4.4 2.5a1.1 1.1 0 0 1-2.06.78c-.28-.75-1.13-1.28-2.34-1.28-1.2 0-2.1.47-2.1 1.2 0 .77.85 1.02 2.36 1.36l1 .23c1.98.44 3.62 1.24 3.62 3.2 0 2.2-2.06 3.6-4.68 3.6Z" />,
  // },
];

const Footer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const COMPANY_LINKS = [
    { nameKey: "navbar.home", link: "/" },
    { nameKey: "navbar.advertisers", link: "/advertisers" },
    { nameKey: "navbar.publishers", link: "/publishers" },
    { nameKey: "navbar.dsp", link: "/hawkview-dsp" },
    { nameKey: "navbar.contact", link: "/contact" },
  ];

  return (
    <footer className="bg-[#181B2A] py-16">
      <ScrollToTop />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 text-center sm:text-left">

          {/* Contacts */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-white text-xl font-bold mb-6 h-7 flex items-center">
              {t("footer.contacts_title", "Contacts")}
            </h4>

            
             <a href="tel:+919999611925"
              className="block text-white font-semibold mb-4 hover:text-cyan-300 transition"
            >
              +91 9108021102
            </a>
            <p className="text-gray-400 leading-7 mb-4 max-w-xs">
              <span className="text-white font-semibold">
                {t("footer.singapore", "Singapore")}
              </span>
              : 108 CIRCULAR ROAD, SINGAPORE - 049422
            </p>
            <p className="text-gray-400 leading-7 mb-5 max-w-xs">
              <span className="text-white font-semibold">
                {t("footer.india", "India")}
              </span>
               : A101, DSR White Waters, Sarjapura Road, Bengaluru -560035, Karnataka, India.
            </p>
             <p className="text-gray-400 leading-7 mb-5 max-w-xs">
              <span className="text-white font-semibold">
                {t("footer.USA", "USA")}
              </span>
              : 2514 85th Drive Northeast Unit W4,  Lake Stevens, WA 98258
            </p>

            
             <a href="mailto:hello@plaunchpad.com"
              className="text-cyan-400 hover:text-cyan-300 transition"
            >
              contact@appfirst.ai
            </a>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-white text-xl font-bold mb-6 h-7 flex items-center">
              {t("footer.company_title", "Company")}
            </h4>

            <ul className="space-y-4 flex flex-col items-center sm:items-start">
              {COMPANY_LINKS.map((item) => (
                <li key={item.nameKey}>
                  <button
                    type="button"
                    onClick={() => navigate(item.link)}
                    className="text-gray-400 hover:text-white transition duration-300 text-center sm:text-left"
                  >
                    {t(item.nameKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-white text-xl font-bold mb-6 h-7 flex items-center">
              {t("footer.follow_us", "Follow Us")}
            </h4>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              {SOCIAL_LINKS.map((item) => (
                
                 <a key={item.name}
                  href={item.link}
                  aria-label={item.name}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 hover:bg-cyan-400/10 transition duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    {item.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} {t("footer.copyright", "All rights reserved.")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;