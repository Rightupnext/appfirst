import React from "react";

const LOGO_MAX_DIMENSION = 96;

const PARTNERS = [
  {
    name: "Cleartrip",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784807355/jpg_yeunw4.avif",
  },
  {
    name: "Fanatics",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784636293/3-4_jsryk9.png",
  },
  {
    name: "Be",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784636390/2d01eebb-logo2022-07-1_eoa6yu.png",
  },
  {
    name: "AngelOne",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784636505/1773754004919-angel-one-logo_mshben.png",
  },
  {
    name: "AkBank",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784636586/Akbank_hkl1o7.png",
  }, 
  {
    name: "Magnit",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780595/logo--red--en_mheoxc.svg",
  },
  {
    name: "AliExpress",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780595/aliexpress-logo_jxmnwz.svg",
  },
  {
    name: "VpBank",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780595/VPBank-final_rtfkrn.svg",
  },
  {
    name: "Burger King",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780595/burger-king_sn0ozs.svg",
  },
  {
    name: "G",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780595/6474928322d48888f6c8cfe5_biz-gcash-logo_yhe3sl.svg",
  },
  {
    name: "Maya",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780596/MAYA-Mint_Green_kxvhfc.svg",
  },
  {
    name: "Navi",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780597/naviLogo.c2380d7b_jwtuds.svg",
  },
  {
    name: "TechcomBank",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780597/techcombank_logo_svg_86201e50d1_zudlux.svg",
  },
  {
    name: "Music",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784780597/music_cengdg.svg",
  },
  {
    name: "NordVPN",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800438/images_apjdja.png",
  },
   {
    name: "Careem",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800439/careem_logo_new_d94ce334cf_00d335976f_ct6n1r.avif",
  },
  {
    name: "Cred",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800439/cred-logo-png_seeklogo-454844_uzvak7.png",
  },
   {
    name: "BBVA",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800440/bbva-logo-vector_ykvm14.png",
  },
   {
    name: "Borrowell",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800440/Borrowell_logo_no_tagline_colour_nwxuak.webp",
  },
   {
    name: "Shopee",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800441/logo-free-download-shopee-transparent-9_e1sfcf.png",
  },
   {
    name: "Mc",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800441/Mc-Donalds-North-India-Mall-Ghaziabad_br9gup.png",
  },
   {
    name: "Swiggy",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800442/SWIGGY.NS_BIG-f0e9f79a_wbm2y8.png",
  },
   {
    name: "KFC",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800442/pngimg.com-kfc_PNG53_lwpoi0.png",
  },
   {
    name: "TikTok",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800442/tiktok-logo_1_csyg6g.svg",
  },
   {
    name: "Turkiya Bankasi",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800442/Tu_%C3%AArkiye_I_%C3%A7s_%C2%BA_Bankas__logo.svg_letxdj.webp",
  },
    {
    name: "Magnit",
    image:
      "https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784800441/logo--red--en_yixtry.svg",
  },

];

const LogoStrip = () => {
  return (
    <section className="relative overflow-hidden bg-gray-100 py-9">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-white/65"></div>

      {/* Custom Animation */}
      <style>{`
        @keyframes logoMarquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        .logo-marquee {
          animation: logoMarquee 50s linear infinite;
        }

        .logo-marquee:hover {
          animation-play-state: paused;
        }

        .logo-strip-img {
          max-width: ${LOGO_MAX_DIMENSION}px;
          max-height: ${LOGO_MAX_DIMENSION}px;
          width: auto;
          height: auto;
          object-fit: contain;
          filter: grayscale(100%) opacity(0.65);
          transition: filter 0.35s ease;
        }

        .logo-strip-card:hover .logo-strip-img {
          filter: grayscale(0%) opacity(1);
        }
      `}</style>

      {/* Marquee Container */}
      <div className="relative overflow-hidden w-full">
        <div className="flex w-max logo-marquee">
          {/* First Set */}
          {PARTNERS.map((partner, index) => (
            <div
              key={`first-${index}`}
              className="mx-4 md:mx-6 flex-shrink-0 w-32 md:w-40 flex flex-col items-center gap-3"
            >
              <div className="logo-strip-card w-full h-28 md:h-32 rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-2">
                <img
                  src={partner.image}
                  alt={partner.name}
                  loading="lazy"
                  className="logo-strip-img"
                />
              </div>

              <span className="text-sm md:text-base font-semibold text-gray-800 tracking-wide">
                {partner.name}
              </span>
            </div>
          ))}

          {/* Duplicate Set for Continuous Marquee */}
          {PARTNERS.map((partner, index) => (
            <div
              key={`second-${index}`}
              className="mx-4 md:mx-6 flex-shrink-0 w-32 md:w-40 flex flex-col items-center gap-3"
            >
              <div className="logo-strip-card w-full h-28 md:h-32 rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-2">
                <img
                  src={partner.image}
                  alt={partner.name}
                  loading="lazy"
                  className="logo-strip-img"
                />
              </div>

              <span className="text-sm md:text-base font-semibold text-gray-800 tracking-wide">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoStrip;