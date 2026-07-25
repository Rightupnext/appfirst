import React from "react";
import { useTranslation } from "react-i18next";

const LOGO_MAX_DIMENSION = 120; // max width/height a logo image can reach
const CARD_WIDTH = 220;
const CARD_HEIGHT = 140;

const SUPPLY_PARTNERS = [
  { name: "TheTradeDesk", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/the-trade-desk-logo-png_seeklogo-626193_tgqn2b.png" },
  { name: "Taboola", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/Taboola_anw7cg.png" },
  { name: "Moloco", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/Moloco_logo_m4zyus.png" },
  { name: "Inmobi", logo:"https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/vf50xluifr07210x7m7xr698yd9i_y3afso.png" },
  { name: "Roku", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/roku-logo_inckt7.png" },
  { name: "TikTok", logo:"https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/tiktok-logo_sqxyof.svg" },
  { name: "Reddit", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792417/37a4a6e4a1c721440246aa14a11aa333d46d8e2848f1c34717c6658ffcc77ba6_c2t0j5.png" },
  { name: "Amazon Ads", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792417/Amazon_Ads_Horizontal_SquidInk_w9pbmg.png" },
  { name: "PubMatic", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792417/414-pubmatic_edtdke.png" },
  { name: "Smartyads", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792416/logo-primary-D36Ubsvz_cemcpn.svg" },
  { name: "AppLovin", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792418/AppLovin_logo_nurdll.png" },
  { name: "Yahoo", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792417/6734d1b6de8c3ac2a443fe9b_yahoo-logo_lrpilc.svg" },
  { name: "Huawei", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792418/huawei_logo_grt84m.png" },
  { name: "DT", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792418/DT_Chroma_logo_primary_bwcatd.svg" },
  { name: "Kwai", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792419/kwai-short-video-community-logo_qu6rho.avif" },
  { name: "Bigo Ads", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792419/images_gfbmkc.jpg" },
  { name: "Mintegral", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792419/logo.754fcf3_lcuzqc.png" },
  { name: "Criteo", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792417/criteo-logo-orange_zwgwrn.svg" },
  { name: "Tencent", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792419/logo_2x-en_bmpqf1.png" },
  { name: "Meta", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792418/download_pezb9q.svg" },
  { name: "Oppo", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792419/oppo-logo-png_seeklogo-619541_iu29ws.png" },
  { name: "Loopme", logo: "https://res.cloudinary.com/djuqr3qlu/image/upload/v1784792419/LoopmeTopLogo_psm6aa.svg" },
];

// split into two rows for a nicer double-marquee effect
const ROW_1 = SUPPLY_PARTNERS.slice(0, Math.ceil(SUPPLY_PARTNERS.length / 2));
const ROW_2 = SUPPLY_PARTNERS.slice(Math.ceil(SUPPLY_PARTNERS.length / 2));

const LogoCard = ({ partner }) => (
  <div className="marquee-card bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center shrink-0">
    {partner.logo ? (
      <img
        src={partner.logo}
        alt={partner.name}
        loading="lazy"
        className="marquee-logo-img"
      />
    ) : (
      <div className="text-center px-2">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 mx-auto mb-2 flex items-center justify-center text-white font-bold">
          {partner.name.charAt(0)}
        </div>
        <p className="font-semibold text-slate-700 text-xs">{partner.name}</p>
      </div>
    )}
  </div>
);

const MarqueeRow = ({ items, direction = "left", speed = 40 }) => (
  <div className="marquee-track-wrap">
    <div
      className="marquee-track"
      style={{
        animationDuration: `${speed}s`,
        animationDirection: direction === "right" ? "reverse" : "normal",
      }}
    >
      {/* duplicate the list twice for a seamless loop */}
      {[...items, ...items].map((partner, i) => (
        <LogoCard key={`${partner.name}-${i}`} partner={partner} />
      ))}
    </div>
  </div>
);

const SupplyPartners = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FBFF] via-white to-[#F6FAFF] py-24">

      <style>{`
        @keyframes fadeUp{
          from{ opacity:0; transform:translateY(50px); }
          to{ opacity:1; transform:translateY(0); }
        }

        .fade-up{
          animation:fadeUp .8s ease both;
        }

        @keyframes marqueeScroll{
          from{ transform:translateX(0); }
          to{ transform:translateX(-50%); }
        }

        .marquee-track-wrap{
          overflow:hidden;
          width:100%;
          -webkit-mask-image:linear-gradient(
            to right,
            transparent 0,
            #000 64px,
            #000 calc(100% - 64px),
            transparent 100%
          );
          mask-image:linear-gradient(
            to right,
            transparent 0,
            #000 64px,
            #000 calc(100% - 64px),
            transparent 100%
          );
        }

        .marquee-track{
          display:flex;
          align-items:center;
          gap:24px;
          width:max-content;
          animation-name:marqueeScroll;
          animation-timing-function:linear;
          animation-iteration-count:infinite;
        }

        .marquee-track-wrap:hover .marquee-track{
          animation-play-state:paused;
        }

        .marquee-card{
          width:${CARD_WIDTH}px;
          height:${CARD_HEIGHT}px;
          padding:16px;
          transition:box-shadow .3s, transform .3s;
        }

        .marquee-card:hover{
          transform:translateY(-4px);
          box-shadow:0 20px 35px rgba(14,83,122,.15);
        }

        .marquee-logo-img{
          max-width:${LOGO_MAX_DIMENSION}px;
          max-height:${LOGO_MAX_DIMENSION}px;
          width:auto;
          height:auto;
          object-fit:contain;
          filter:grayscale(100%) opacity(.65);
          transition:filter .35s;
        }

        .marquee-card:hover .marquee-logo-img{
          filter:grayscale(0%) opacity(1);
        }
      `}</style>

      <div className="absolute -top-32 -left-20 w-72 h-72 rounded-full bg-cyan-300/20 blur-[120px]" />
      <div className="absolute -bottom-32 right-0 w-80 h-80 rounded-full bg-blue-300/20 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="text-center max-w-4xl mx-auto fade-up">
          <span className="inline-flex px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold tracking-[4px] uppercase">
            {t("partners.badge")}
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            {t("partners.heading")}
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8 max-w-3xl mx-auto">
            {t("partners.description")}
          </p>
        </div>

        <div className="mt-20 space-y-8">
          <MarqueeRow items={ROW_1} direction="left" speed={38} />
          <MarqueeRow items={ROW_2} direction="right" speed={44} />
        </div>

      </div>

    </section>
  );
};

export default SupplyPartners;