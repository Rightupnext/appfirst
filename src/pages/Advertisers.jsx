import AdvertisersTimeline from "../components/Advertiserstimeline";
import Footer from "../components/Footer";
import GrowthBanner from "../components/GrowthBanner";
import Navbar from "../components/Navbar";


const Advertisers = () => {
  return (
    <>
    <div id="advertisers">
        <Navbar/>
        <AdvertisersTimeline/>
        <GrowthBanner/>
        <Footer/> 
    </div>
   </>
  )
};

export default Advertisers;