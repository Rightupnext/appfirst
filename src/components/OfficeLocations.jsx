import React from "react";
import { MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

const offices = [
  {
    id: "01",
    title: "offices.singapore.title",
    addresses: [
      "offices.singapore.address1",
      "offices.singapore.address2",
      "offices.singapore.address3",
    ],
    bg: "from-cyan-50 via-white to-cyan-100",
    hoverBg:
      "group-hover:from-cyan-100 group-hover:via-white group-hover:to-cyan-200",
    iconBg: "bg-cyan-100",
    iconColor: "text-[#0E537A]",
    number: "SINGAPORE",
  },
  {
    id: "02",
    title: "offices.india.title",
    addresses: [
      "offices.india.address1",
      "offices.india.address2",
      "offices.india.address3",
      "offices.india.address4",
      "offices.india.address5",
    ],
    bg: "from-orange-50 via-white to-red-50",
    hoverBg:
      "group-hover:from-orange-100 group-hover:via-white group-hover:to-red-100",
    iconBg: "bg-red-100",
    iconColor: "text-[#FD5C58]",
    number: "INDIA",
  },
  {
    id: "03",
    title: "offices.usa.title",
    addresses: [
      "offices.usa.address1",
      "offices.usa.address2",
      "offices.usa.address3",
      "offices.usa.address4",
    ],
   bg: "from-amber-50 via-white to-yellow-100",
hoverBg:
  "group-hover:from-amber-100 group-hover:via-white group-hover:to-yellow-200",
iconBg: "bg-amber-100",
iconColor: "text-amber-600",
number: "USA",
  },
];

const OfficeLocations = () => {
  const { t } = useTranslation();

  return (
    <section className="relative mt-20 overflow-hidden bg-[#F8FBFD] py-10 sm:py-12 md:py-14 lg:py-16">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 -top-20 h-64 w-64 rounded-full bg-cyan-100/50 blur-[100px] sm:h-80 sm:w-80" />

      <div className="pointer-events-none absolute -bottom-20 -right-32 h-64 w-64 rounded-full bg-red-100/50 blur-[100px] sm:h-80 sm:w-80" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-bold leading-tight text-[#0E537A] sm:text-3xl md:text-4xl lg:text-5xl">
            {t("offices.title")}
          </h2>
        </div>

        {/* Office Cards */}
        <div
          className="
            mt-8
            grid
            grid-cols-1
            items-stretch
            gap-5
            sm:mt-10
            sm:gap-6
            md:mt-12
            md:gap-7
            lg:mt-14
            lg:grid-cols-3
            lg:gap-6
            xl:gap-8
          "
        >
          {offices.map((office) => (
            <div
              key={office.id}
              className="
                group
                relative
                flex
                h-full
                min-w-0
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-[1px]
                shadow-sm
                transition-all
                duration-500
                hover:-translate-y-2
                hover:shadow-xl
                sm:rounded-3xl
                lg:rounded-[28px]
              "
            >

              {/* Gradient Border */}
              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-2xl
                  bg-gradient-to-br
                  from-cyan-200
                  via-transparent
                  to-orange-200
                  opacity-0
                  transition-opacity
                  duration-500
                  group-hover:opacity-100
                  sm:rounded-3xl
                  lg:rounded-[28px]
                "
              />

              {/* Card */}
              <div
                className={`
                  relative
                  flex
                  min-h-[300px]
                  w-full
                  flex-col
                  overflow-hidden
                  rounded-[15px]
                  bg-gradient-to-br
                  ${office.bg}
                  ${office.hoverBg}
                  p-4
                  transition-all
                  duration-500
                  sm:min-h-[320px]
                  sm:rounded-[23px]
                  sm:p-5
                  md:min-h-[340px]
                  md:p-6
                  lg:min-h-[360px]
                  lg:rounded-[21px]
                  lg:p-6
                  xl:p-7
                `}
              >

                {/* Decorative Circle */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-14
                    -top-14
                    h-28
                    w-28
                    rounded-full
                    bg-white/70
                    transition-all
                    duration-700
                    group-hover:scale-150
                    sm:h-36
                    sm:w-36
                    md:h-40
                    md:w-40
                  "
                />
{/* 
<div
  className="
    pointer-events-none
    absolute
    bottom-0
    right-0
    flex
    h-16
    w-full
    items-end
    justify-end
    overflow-hidden
    px-4
    pb-3
    sm:h-20
    sm:px-5
    sm:pb-4
    md:h-24
    md:px-6
    md:pb-4
    lg:px-6
    xl:px-7
  "
>
  <h1
    className="
      w-full
      text-right
      text-2xl
      font-black
      leading-none
      tracking-[2px]
      text-[#0E537A]/[0.06]
      transition-all
      duration-500
      group-hover:text-[#0E537A]/[0.08]
      sm:text-3xl
      md:text-4xl
      lg:text-4xl
      xl:text-5xl
      xl:tracking-widest
    "
  >
    {office.number}
  </h1>
</div> */}

                {/* Top Content */}
                <div className="relative z-10">

                  {/* Icon */}
                  <div
                    className={`
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      ${office.iconBg}
                      transition-all
                      duration-500
                      group-hover:rotate-6
                      group-hover:bg-white
                      sm:h-12
                      sm:w-12
                      sm:rounded-2xl
                      md:h-14
                      md:w-14
                    `}
                  >
                    <MapPin
                      className={`
                        h-5
                        w-5
                        ${office.iconColor}
                        transition-all
                        duration-500
                        sm:h-6
                        sm:w-6
                        md:h-7
                        md:w-7
                      `}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className="
                      mt-3
                      text-lg
                      font-bold
                      leading-tight
                      text-[#0E537A]
                      sm:mt-4
                      sm:text-xl
                      md:text-2xl
                    "
                  >
                    {t(office.title)}
                  </h3>

                  {/* Animated Line */}
                  <div
                    className="
                      mt-2
                      h-1
                      w-10
                      rounded-full
                      bg-[#FD5C58]
                      transition-all
                      duration-500
                      group-hover:w-20
                      sm:mt-3
                      sm:w-12
                      md:w-14
                      md:group-hover:w-24
                    "
                  />

                </div>

                {/* Address Area */}
                <div
                  className="
                    relative
                    z-10
                    mt-4
                    min-h-[120px]
                    sm:mt-5
                    sm:min-h-[130px]
                    md:mt-6
                    md:min-h-[140px]
                  "
                >
                  <div className="flex flex-col gap-1 sm:gap-1.5">
                    {office.addresses.map((item, index) => (
                      <p
                        key={`${item}-${index}`}
                        className="
                          max-w-full
                          break-words
                          text-sm
                          font-medium
                          leading-5
                          text-slate-600
                          sm:text-[15px]
                          sm:leading-6
                        "
                      >
                        {t(item)}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Bottom Office Number */}
                <div
                  className="
                    relative
                    z-10
                    mt-auto
                    flex
                    items-center
                    justify-between
                    pt-3
                    sm:pt-4
                  "
                >
                  <span
                    className="
                      text-[9px]
                      font-bold
                      tracking-[2px]
                      text-slate-400
                      sm:text-[10px]
                      sm:tracking-[3px]
                      md:text-xs
                      md:tracking-[3px]
                    "
                  >
                    OFFICE {office.id}
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfficeLocations;