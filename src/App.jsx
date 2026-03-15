import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="bg-secondary dark:bg-slate-900 text-white transition-colors duration-500">
      <Navbar />
      <Home />
      <Projects />
      <Resume />
      <Education />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
