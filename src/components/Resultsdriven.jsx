// import React from "react";
// import { ArrowRight, Bell, CheckCircle } from "lucide-react";
// import { TypeAnimation } from "react-type-animation";
// import { useTranslation } from "react-i18next";

// const ResultsDriven = () => {
//   const { t } = useTranslation();

//   const NOTIFICATIONS = [
//     {
//       name: t("resultsdriven.notif1_name", "Clifford Halo"),
//       note: t("resultsdriven.notif1_note", "Campaign message received"),
//       time: t("resultsdriven.notif1_time", "2 hours ago"),
//       color: "bg-orange-400",
//     },
//     {
//       name: t("resultsdriven.notif2_name", "Lottie Marsh"),
//       note: t("resultsdriven.notif2_note", "Revenue increased"),
//       time: t("resultsdriven.notif2_time", "3 hours ago"),
//       color: "bg-cyan-400",
//     },
//     {
//       name: t("resultsdriven.notif3_name", "BTC News"),
//       note: t("resultsdriven.notif3_note", "+39.69% Growth"),
//       time: t("resultsdriven.notif3_time", "3 hours ago"),
//       color: "bg-pink-500",
//     },
//   ];

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-28">

//       {/* Glow */}
//       <div className="absolute top-0 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

//       <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
//         <div className="grid lg:grid-cols-2 gap-20 items-center">

//           {/* LEFT VISUAL */}
//           <div className="relative flex justify-center">

//             {/* Main Image */}
//             <div className="relative w-full max-w-lg rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl group">
//               <img
//                 src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
//                 alt="team"
//                 className="w-full h-[420px] object-cover group-hover:scale-110 transition-all duration-700"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#0E537A]/80 via-transparent to-transparent"/>
//             </div>

//             {/* Notification Card */}
//             <div className="absolute -bottom-12 -right-6 w-72 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-5">

//               <div className="flex items-center gap-3 mb-5">
//                 <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
//                   <Bell size={18} className="text-white"/>
//                 </div>
//                 <div>
//                   <p className="text-white text-sm font-semibold">{t("resultsdriven.live_updates", "Live Updates")}</p>
//                   <p className="text-white/50 text-xs">{t("resultsdriven.real_time", "Real time performance")}</p>
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 {NOTIFICATIONS.map((item, index) => (
//                   <div key={index} className="flex items-center gap-3">
//                     <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center text-white text-xs font-bold`}>
//                       {item.name[0]}
//                     </div>
//                     <div>
//                       <p className="text-white text-xs font-semibold">{item.name}</p>
//                       <p className="text-white/50 text-[11px]">{item.note}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Floating Badge */}
//             <div className="absolute top-10 -left-8 hidden md:flex w-28 h-28 rounded-full bg-white items-center justify-center flex-col text-[#0E537A] font-bold shadow-xl">
//               <CheckCircle size={24}/>
//               99.9%
//               <span className="text-xs">{t("resultsdriven.success", "Success")}</span>
//             </div>
//           </div>

//           {/* RIGHT CONTENT */}
//           <div>
//             <p className="text-white text-xs uppercase tracking-[4px] font-semibold mb-5">
//               {t("resultsdriven.eyebrow", "Uniquely Digital")}
//             </p>

//             <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
//               <TypeAnimation
//                 sequence={[t("resultsdriven.title1", "Results Driven")]}
//                 wrapper="span"
//                 speed={60}
//                 cursor={false}
//                 repeat={0}
//               />
//               <br />
//               <span className="text-[#FFD3D0]">
//                 <TypeAnimation
//                   sequence={[1200, t("resultsdriven.title2", "Digital Marketing Services")]}
//                   wrapper="span"
//                   speed={60}
//                   cursor={false}
//                   repeat={0}
//                 />
//               </span>
//             </h2>

//             <TypeAnimation
//               sequence={[2500, t("resultsdriven.description", "Performance Launchpad delivers powerful multi-channel digital marketing solutions that connect brands with the right audience. We combine technology, insights, and creative strategies to maximize engagement, conversions, and business growth.")]}
//               wrapper="p"
//               speed={70}
//               cursor={true}
//               repeat={0}
//               className="text-white/70 leading-8 max-w-xl mb-8"
//             />
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default ResultsDriven;
