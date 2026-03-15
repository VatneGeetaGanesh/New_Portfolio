import React from "react";

export default function Resume() {
  return (
    <section id="resume" className="py-20 px-6 bg-secondary dark:bg-slate-800">
      
      <h2 className="text-4xl font-bold text-primary text-center mb-12">
        Resume
      </h2>

      <div className="max-w-4xl mx-auto bg-slate-700 p-8 rounded-lg shadow-lg">

        <h3 className="text-2xl font-semibold mb-4">
          Geeta Vatne
        </h3>

        <p className="mb-2">
          Java Full-Stack Developer | React Developer
        </p>

        <p className="mb-2">
          <strong>Skills:</strong> Java, React.js, HTML, CSS, JavaScript, Node.js, Spring Boot, MySQL, REST APIs, Git
        </p>

        <p className="mb-2">
          <strong>Experience:</strong> Fresher
        </p>

        <a
          href="/images/resume/Geeta_Vatne_Java.pdf"
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}