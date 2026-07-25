import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LogoStrip from "../components/Logostrip";
// import About from "../components/About";
// import Features from "../components/Features";
// import ResultsDriven from "../components/Resultsdriven";
import Stats from "../components/Stats";
// import Process from "../components/Process";
// import Ecosystem from "../components/Ecosystem";
import CTA from "../components/Cta";
import Footer from "../components/Footer";
import Services from "../components/Services";
import MeasurementPartners from "../components/MeasurementPartners";

const Home = () => {
  return (
    <div className="bg-[#0B0E1C] min-h-screen"id="/">
      <Navbar />
      <Hero />
      <LogoStrip />
      {/* <About /> */}
      {/* <Features /> */}
      <Services/>
      <MeasurementPartners/>
      {/* <ResultsDriven /> */}
      <Stats />
      {/* <Process /> */}
      {/* <Ecosystem /> */}
      <CTA />

      <Footer />
    </div>
  );
};

export default Home;