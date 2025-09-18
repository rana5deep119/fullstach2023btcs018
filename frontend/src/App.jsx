import React from "react";
import ContactForm from "./components/ContactForm"
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";

function App() {
  

  return (
    <>
      <div>
        <Navbar/>
        <HeroSection/>
        <Section1/>
        <Section2/>
        <ContactForm/>
        <Footer/>
      </div>
    </>
  )
}

export default App
