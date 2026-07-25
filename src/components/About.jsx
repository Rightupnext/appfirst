// import React from "react";
// import { ArrowRight, Users, Handshake } from "lucide-react";
// import { useTranslation } from "react-i18next";
// import Counter from "./Counter";

// const About = () => {
//   const { t } = useTranslation();

//   const STATS = [
//     {
//       value: "200+",
//       label: t("about.satisfied_clients", "Satisfied Clients"),
//       icon: Users,
//     },
//     {
//       value: "600+",
//       label: t("about.media_partnerships", "Media Partnerships"),
//       icon: Handshake,
//     },
//   ];

//   return (
//     <section
//       id="about"
//       className="relative overflow-hidden bg-gradient-to-br from-[#0E537A] via-[#0E537A] to-[#FD5C58] py-24"
//     >

//       {/* Background Glow */}
//       <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>


//       <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

//         <div className="grid lg:grid-cols-2 gap-20 items-center">


//           {/* LEFT CONTENT */}
//           <div className="space-y-7">

//             <p className="flex items-center gap-3 text-white text-xs font-semibold tracking-[4px] uppercase">
//               <span className="h-px w-8 bg-white"></span>
//               {t("about.title")}
//             </p>


//             <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
//               {t("about.heading_part1", "Powering")}
//               <span className="block text-[#FFD3D0]">
//                 {t("about.heading_part2", "Digital Growth")}
//               </span>
//             </h2>


//             <p className="text-white/70 text-base leading-8 max-w-xl">
//               {t("about.para")}
//             </p>


//             <a
//               href="#"
//               className="inline-flex items-center gap-3 text-white font-semibold group"
//             >
//               {t("about.read_more", "Read More")}

//               <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#0E537A] transition-all duration-300">
//                 <ArrowRight size={16}/>
//               </span>

//             </a>

//           </div>



//           {/* RIGHT CONTENT */}

//           <div className="relative">

//             <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

//               <h3 className="text-2xl font-bold text-white mb-5">
//                 {t("about.solution_title", "Our Solutions are Tailored to Align with your Goals")}
//               </h3>


//               <p className="text-white/70 leading-8">
//                 {t("about.solution_desc", "From expert marketers to innovative designers and developers, we are a diverse team of result-oriented professionals. Our success is measured by our clients' growth. We combine digital channels, technology, and creative strategies to maximize conversions.")}
//               </p>



//               {/* Stats */}

//               <div className="grid grid-cols-2 gap-5 mt-10">

//                 {STATS.map((stat,index)=>{

//                   const Icon = stat.icon;

//                   return (

//                     <div
//                       key={index}
//                       className="
//                       group
//                       bg-white/10
//                       border
//                       border-white/20
//                       rounded-2xl
//                       p-5
//                       hover:bg-white/20
//                       transition-all
//                       duration-500
//                       hover:-translate-y-2
//                       "
//                     >

//                       <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
//                         <Icon 
//                           size={20}
//                           className="text-white"
//                         />
//                       </div>


//                      <h4 className="text-4xl font-extrabold text-white">
//                         <Counter
//                             value={stat.value.replace("+","")}
//                             suffix="+"
//                         />
//                         </h4>


//                       <p className="text-white/60 text-sm mt-2">
//                         {stat.label}
//                       </p>


//                     </div>

//                   );

//                 })}

//               </div>


//             </div>


//             {/* Floating Badge */}

//             <div className="
//               absolute 
//               -top-6 
//               -right-6
//               hidden
//               md:flex
//               items-center
//               justify-center
//               w-24
//               h-24
//               rounded-full
//               bg-white
//               text-[#0E537A]
//               font-bold
//               text-center
//               text-sm
//               shadow-xl
//             ">
//               {t("about.ai_powered", "AI Powered")}
//             </div>


//           </div>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default About;