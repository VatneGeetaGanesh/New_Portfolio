import React from "react";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "Resume Builder",
    description: "Create professional resumes easily with templates and export options.",
    image: "/images/project1.png",
    link: "https://lively-valkyrie-dbb7cb.netlify.app/"
  },
  {
    title: "HireNest - Student & HR Job Portal",
    description: "A job portal connecting students and HR for recruitment opportunities.",
    image: "/images/project2.png",
    link: "#"
  },
  {
    title: "SuperAI",
    description: "AI-powered platform for text, image, video, and code generation.",
    image: "/images/project3.jpeg",
    link: "#"
  },
  {
    title: "OMDB Movie Explorer",
    description: "Movie explorer platform using OMDB API with search and favourites.",
    image: "/images/project4.png",
    link: "http://localhost:5174/"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">

      <h2 className="text-4xl font-bold text-center text-blue-400 mb-12">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}

      </div>

    </section>
  );
}