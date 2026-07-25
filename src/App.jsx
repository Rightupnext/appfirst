import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Advertisers from "./pages/Advertisers";
import Publishers from "./pages/Publishers";
import HawkviewDSP from "./pages/HawkviewDSP";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/advertisers" element={<Advertisers />} />
        <Route path="/publishers" element={<Publishers />} />
        <Route path="/hawkview-dsp" element={<HawkviewDSP />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;