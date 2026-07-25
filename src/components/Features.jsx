// import React from "react";
// import { useTranslation } from "react-i18next";
// import {
//   Smartphone,
//   FileText,
//   LineChart,
// } from "lucide-react";

// const Features = () => {
//   const { t } = useTranslation();

//   const FEATURES = [
//     {
//       icon: Smartphone,
//       title: t("featuress.items.user_acquisition.title", "Mobile App User Acquisition"),
//       description: t("featuress.items.user_acquisition.desc", "We provide centralized mobile app user acquisition services to help you launch your app into the performance marketing space and optimize your app growth strategy."),
//       position: "lg:-translate-y-10",
//       featured: true,
//     },
//     {
//       icon: FileText,
//       title: t("featuress.items.reporting_system.title", "Smart Reporting System"),
//       description: t("featuress.items.reporting_system.desc", "Advanced reporting tools provide complete visibility of your media spends across multiple channels with daily, weekly and monthly insights."),
//       position: "",
//       featured: false,
//     },
//     {
//       icon: LineChart,
//       title: t("featuress.items.tracking_system.title", "Seamless Tracking System"),
//       description: t("featuress.items.tracking_system.desc", "Our technology connects with your app ecosystem to track every performance metric accurately with 99.9% reliability."),
//       position: "lg:translate-y-10",
//       featured: false,
//     },
//   ];

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-r from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-24">

//       {/* Glow */}
//       <div className="absolute top-0 left-1/3 w-72 h-72 bg-cyan-400/20 blur-3xl rounded-full"></div>


//       <div className="relative max-w-7xl mx-auto px-6 lg:px-10">


//         {/* Heading */}

//         <div className="text-center mb-16">

//           <p className="text-white uppercase tracking-[4px] text-xs font-semibold mb-4">
//             {t("featuress.subtitle", "Our Features")}
//           </p>

//           <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
//             {t("featuress.title_part1", "Technology That")}
//             <span className="text-[#FFD3D0]">
//               {" "}{t("features.title_part2", "Drives Growth")}
//             </span>
//           </h2>

//         </div>



//         {/* Cards */}

//         <div className="grid md:grid-cols-3 gap-8 items-center">


//           {FEATURES.map((feature,index)=>{

//             const Icon = feature.icon;


//             return (

//               <div
//                 key={index}
//                 className={`
//                   group
//                   relative
//                   rounded-3xl
//                   p-8
//                   transition-all
//                   duration-500
//                   hover:-translate-y-4
//                   ${feature.position}

//                   ${
//                     feature.featured
//                     ?
//                     "bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
//                     :
//                     "bg-white/5 border border-white/10"
//                   }
//                 `}
//               >


//                 {/* Number */}

//                 <span className="
//                   absolute
//                   top-5
//                   right-6
//                   text-6xl
//                   font-bold
//                   text-white/5
//                 ">
//                   0{index+1}
//                 </span>



//                 {/* Icon */}

//                 <div
//                   className="
//                     w-16
//                     h-16
//                     rounded-2xl
//                     bg-gradient-to-br
//                     from-cyan-400
//                     to-blue-600
//                     flex
//                     items-center
//                     justify-center
//                     mb-7
//                     shadow-lg
//                     group-hover:scale-110
//                     transition-all
//                     duration-500
//                   "
//                 >

//                   <Icon 
//                     size={28}
//                     className="text-white"
//                   />

//                 </div>




//                 <h3 className="
//                   text-xl
//                   font-bold
//                   text-white
//                   mb-4
//                 ">
//                   {feature.title}
//                 </h3>



//                 <p className="
//                   text-white/60
//                   text-sm
//                   leading-7
//                   mb-6
//                 ">
//                   {feature.description}
//                 </p>


//                 {/* Bottom Glow */}

//                 <div className="
//                   absolute
//                   inset-x-10
//                   bottom-0
//                   h-px
//                   bg-gradient-to-r
//                   from-transparent
//                   via-white/40
//                   to-transparent
//                 "/>


//               </div>

//             );

//           })}


//         </div>


//       </div>

//     </section>
//   );
// };

// export default Features;