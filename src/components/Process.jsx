// import React from "react";
// import { useTranslation } from "react-i18next";
// import { Check, Gift } from "lucide-react";

// const Process = () => {
//   const { t } = useTranslation();

//   const POINTS = [
//     {
//       title: t("process.point1_title", "Premium Demand"),
//       description: t("process.point1_desc", "We test the offers and cherry-pick them for you to ensure that you always have a higher eCPM."),
//     },
//     {
//       title: t("process.point2_title", "Unrivalled Support"),
//       description: t("process.point2_desc", "Our highly skilled team provides continuous support round the clock."),
//     },
//   ];

//   return (
//     <section className="bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-24">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">

//         {/* Left */}
//         <div>
//           <p className="flex items-center gap-2 text-white text-xs font-semibold tracking-widest uppercase mb-4">
//             <span className="text-white">/</span>
//             {t("process.eyebrow", "Exceptional Monetisation")}
//             <span className="text-white">/</span>
//           </p>
//           <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
//             {t("process.title", "Proven Process for Growing Your Business")}
//           </h2>
//           <p className="text-white leading-relaxed mb-10 max-w-md">
//             {t("process.description", "Performance Launchpad has an ample amount of offers for you to monetise your traffic. Easy conversions and quick feedback.")}
//           </p>

//           <div className="flex flex-col gap-8">
//             {POINTS.map((point) => (
//               <div key={point.title} className="flex gap-4">
//                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
//                   <Check size={16} className="text-white" />
//                 </div>
//                 <div>
//                   <h4 className="text-white font-bold mb-1">{point.title}</h4>
//                   <p className="text-white text-sm leading-relaxed max-w-sm">{point.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right */}
//         <div className="relative">
//           <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
//             <img
//               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
//               alt="Team working together outdoors"
//               className="w-full h-96 object-cover"
//             />
//           </div>
//           <div className="absolute top-8 -right-6 w-48 rounded-xl bg-[#1E1657]/95 backdrop-blur border border-white/10 shadow-2xl p-4 hidden sm:block">
//             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center mb-3">
//               <Gift size={15} className="text-white" />
//             </div>
//             <p className="text-gray-400 text-[11px] mb-1">{t("process.card_label", "You just earn")}</p>
//             <p className="text-cyan-400 text-sm font-bold mb-2">0.02343.00 BTC</p>
//             <a href="#" className="text-cyan-400 text-[10px] font-semibold underline">
//               {t("process.card_history", "See history")}
//             </a>
//             <button className="mt-3 w-full text-[10px] font-semibold text-white bg-white/10 rounded-full py-1.5 hover:bg-white/20 transition-colors">
//               {t("process.card_dismiss", "Dismiss")}
//             </button>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Process;