// import React from "react";
// import { ChevronRight, Mail, Phone, MapPin } from "lucide-react";
// import { useTranslation } from "react-i18next";

// const ContactHero = () => {
//   const { t } = useTranslation();

//   return (
//     <section
//       className="relative overflow-hidden bg-linear-to-br from-[#0E537A] via-[#125F8E] to-[#FD5C58] pt-16 pb-16 sm:pt-24 sm:pb-24 md:pt-28 md:pb-28 lg:pt-44 lg:pb-50 sm:mt-10 mt-20"
//     >

//       {/* Background Blur */}
//       <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px]" />
//       <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-pink-500/20 blur-[140px]" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">

//           {/* Left */}
//           <div className="text-white text-center lg:text-left">

//             <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 sm:px-5 sm:py-2 backdrop-blur-lg border border-white/20">
//               <div className="w-2 h-2 shrink-0 rounded-full bg-green-400"></div>
//               <span className="text-xs sm:text-sm">
//                 {t("contact.badge")}
//               </span>
//             </div>

//             <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mt-5 sm:mt-8 leading-tight px-2 sm:px-0">
//               {t("contact.title1")}
//             </h1>

//             <p className="mt-3 sm:mt-6 text-sm sm:text-lg text-white/80 max-w-xl mx-auto lg:mx-0 leading-6 sm:leading-8 px-2 sm:px-0">
//               {t("contact.description")}
//             </p>

//             {/* <div className="flex items-center justify-center lg:justify-start mt-10 text-white/80">
//               <span>{t("contact.home")}</span>

//               <ChevronRight size={18} className="mx-2" />

//               <span className="text-white font-semibold">
//                 {t("contact.current")}
//               </span>
//             </div> */}
//           </div>

//           {/* Right Card */}
//           <div className="relative flex items-center justify-center h-56 sm:h-80 md:h-90 lg:h-auto">

//             {/* Background Glow */}
//             <div className="absolute h-52 w-52 sm:h-72 sm:w-72 md:h-95 md:w-95 lg:h-130 lg:w-130 rounded-full bg-cyan-400/20 blur-[100px] sm:blur-[140px]" />

//             {/* Decorative Ring */}
//             <div className="absolute h-44 w-44 sm:h-64 sm:w-64 md:h-80 md:w-80 lg:h-105 lg:w-105 rounded-full border border-white/10" />

//             {/* Main Illustration */}
//             {/* <img
//               src="https://res.cloudinary.com/dfu9u7nlz/image/upload/v1784616371/istockphoto-1399563888-612x612_rmkztp.jpg" // Replace with your illustration
//               alt={t("contacthero.image_alt")}
//               className="relative z-10 w-full max-w-[540px] object-contain transition-transform duration-700 hover:scale-105"
//             /> */}

//             {/* Top Left Glass Circle */}
//             <div className="absolute left-3 top-4 sm:left-8 sm:top-12 h-8 w-8 sm:h-16 sm:w-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl animate-pulse" />

//             {/* Bottom Right Glass Circle */}
//             <div className="absolute bottom-4 right-3 sm:bottom-12 sm:right-10 h-9 w-9 sm:h-20 sm:w-20 rounded-full border border-cyan-300/20 bg-cyan-400/10 backdrop-blur-xl" />

//             {/* Floating Square */}
//             <div className="absolute right-6 top-6 sm:right-20 sm:top-20 h-6 w-6 sm:h-12 sm:w-12 rotate-12 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl" />

//             {/* Floating Small Circle */}
//             <div className="absolute bottom-8 left-5 sm:bottom-24 sm:left-16 h-4 w-4 sm:h-8 sm:w-8 rounded-full bg-[#FD5C58]/70 shadow-lg" />

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default ContactHero;