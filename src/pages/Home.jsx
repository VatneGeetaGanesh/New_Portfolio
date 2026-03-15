import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Home() {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 overflow-hidden"
    >
      {/* Floating gradient circles */}
      <div className="absolute w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-40 animate-pulse blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-gradient-to-r from-pink-500 to-indigo-400 rounded-full opacity-30 animate-pulse blur-3xl bottom-20 right-10"></div>

      {/* Profile Card */}
      <div className="relative z-10 bg-gray-900/70 backdrop-blur-md rounded-3xl shadow-2xl p-10 flex flex-col items-center text-center max-w-md animate-fade-in">
        {/* Profile Image */}
        <img
          src="/images/profile.jpg" // replace with your image
          alt="Geeta Vatne"
          className="w-44 h-44 rounded-full border-4 border-blue-500 shadow-lg mb-6 hover:scale-105 transition-transform duration-500"
        />

        {/* Name */}
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent animate-text-gradient mb-4">
          Geeta Vatne
        </h1>

        {/* Title */}
        <p className="text-xl text-gray-300 mb-6">
          Software Developer | React & Java | Creative Coder
        </p>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <a
            href="#projects"
            className="px-6 py-2 rounded-full bg-blue-500 hover:bg-blue-600 transition text-white font-semibold shadow-lg"
          >
            My Projects
          </a>
          <a
            href="#resume"
            className="px-6 py-2 rounded-full border border-blue-400 hover:bg-blue-500 hover:text-white transition text-blue-400 font-semibold shadow-lg"
          >
            View Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6">
          <a
            href="https://github.com/VatneGeetaGanesh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-400 transition text-3xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/geeta-vatne-914325268/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-500 transition text-3xl"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Animated Floating Card */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500 rounded-2xl shadow-xl animate-float hover:scale-110 transition-transform"></div>
      <div className="absolute bottom-1/4 right-1/3 w-36 h-36 bg-purple-500 rounded-2xl shadow-xl animate-float hover:scale-110 transition-transform"></div>
    </section>
  );
}
