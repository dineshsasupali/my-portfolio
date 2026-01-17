import React from "react";
import Navbar from "./components/Navbar/page";
import HeroSection from "./components/HeroSection/page";
import About from "./components/About/page";
import {Skills} from "./components/Skills/page";
import { Skiper16 } from "./components/Projects/page";
import Footer from "./components/Footer/page";

const page = () => {
  return (
    <div className="w-screen h-screen bg-(--background)">
      <Navbar />
      <HeroSection />
      <About />
      <Skills />
      <Skiper16 />
      <Footer />
    </div>
  );
};

export default page;
