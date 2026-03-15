import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 z-50 bg-secondary dark:bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">Geeta Vatne</h1>
        <ul className="flex gap-6">
          <li><a href="#home" className="hover:text-primary">Home</a></li>
          <li><a href="#projects" className="hover:text-primary">Projects</a></li>
          <li><a href="#resume" className="hover:text-primary">Resume</a></li>
          <li><a href="#education" className="hover:text-primary">Education</a></li>
          <li><a href="#experience" className="hover:text-primary">Experience</a></li>
          <li><a href="#contact" className="hover:text-primary">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
