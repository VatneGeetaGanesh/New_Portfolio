import React from "react";

export default function ProjectCard({ title, description, image, link }) {
  return (
    <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">

      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <h3 className="text-xl font-bold text-white mb-2">
          {title}
        </h3>

        <p className="text-gray-400 mb-4">
          {description}
        </p>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          View Project
        </a>

      </div>

    </div>
  );
}