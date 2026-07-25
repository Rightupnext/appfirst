import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Counter from "./Counter";
import {
  Activity,
  MousePointerClick,
  TrendingUp,
  RadioTower,
  Newspaper,
} from "lucide-react";

const Stats = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  const STATS = [
    {
      value: "700",
      suffix: "+",
      label: t("stats.in_app_events", "In App Events Per Month"),
      icon: Activity,
    },
    {
      value: "50",
      suffix: "+",
      label: t("stats.avg_clicks", "Average Clicks Per Month"),
      icon: MousePointerClick,
    },
    {
      value: "100",
      suffix: "K",
      label: t("stats.traffic_increase", "Avg. Increase in Traffic MoM"),
      icon: TrendingUp,
    },
    {
      value: "6000",
      suffix: "+",
      label: t("stats.media_sources", "Media Sources"),
      icon: RadioTower,
    },
    {
      value: "10",
      suffix: "MN+",
      label: t("stats.media", "Media Reach"),
      icon: Newspaper,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStartCount(true);
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#0E537A] via-[#123F5B] to-[#FD5C58] py-24 sm:py-28 lg:py-32"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* HEADING */}
        <div className="mb-14 sm:mb-16 lg:mb-20 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
            {t("stats.title2", "Numbers that drive growth")}
          </h2>
        </div>

        {/* STATS */}
        <div className="flex flex-wrap justify-center gap-5">
          {STATS.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(20%-16px)] rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm px-7 py-9 sm:px-8 sm:py-10 transition-colors duration-300 hover:bg-white/[0.1] hover:border-white/25"
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center mb-6 transition-colors duration-300 group-hover:border-[#FD5C58]/50 group-hover:bg-[#FD5C58]/10">
                  <Icon size={18} strokeWidth={1.75} className="text-white transition-colors duration-300 group-hover:text-[#FFD3D0]" />
                </div>

                {/* Number */}
                <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
                  <Counter value={stat.value} suffix={stat.suffix} start={startCount} />
                </h3>

                {/* Label */}
                <p className="mt-2 text-sm text-white/60 leading-relaxed">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Stats;