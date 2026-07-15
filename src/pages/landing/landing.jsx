import "./Landing.css";

import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Features from "../../components/Features/Features";
import Steps from "../../components/Steps/Steps";
import Footer from "../../components/Footer/Footer";


function Landing() {
  return (
    <div className="landing">

      <Navbar />
      <Hero />
      <Features />
      <Steps />
      <Footer />

    </div>
  );
}

export default Landing;