import React from "react";

const experienceData = [
  {
    role: "Software Developer Intern",
    company: "CodSoft",
    link: "https://www.codsoft.in",
    period: "Feb 2024 - Feb 2024",
    description:
      "Developed web applications using React and Node.js with MongoDB. Collaborated with teams and improved application performance."
  },
  {
    role: "Software Developer Intern",
    company: "Zidio Development",
    link: "#",
    period: "Mar 2025 - Jun 2025",
    description:
      "Worked on full-stack applications, created responsive UI using React, integrated REST APIs and optimized database queries."
  },
  {
    role: "Software Developer",
    company: "Cravita Technology India Pvt Ltd",
    link: "https://cravitaindia.com/",
    period: "Sep 2025 - Present",
    description:
      "Developed HireNest – a Student & HR Job Portal using Spring Boot, React and MySQL. Implemented REST APIs, authentication and job management features."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-slate-900">

      <h2 className="text-4xl font-bold text-center text-blue-400 mb-12">
        Experience
      </h2>

      <div className="max-w-4xl mx-auto space-y-6">

        {experienceData.map((exp, index) => (
          <div
            key={index}
            className="bg-slate-700 p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
          >

            <h3 className="text-2xl font-semibold text-white">
              {exp.role}
            </h3>

            <p className="text-blue-400 font-medium">
              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {exp.company}
              </a>
            </p>

            <p className="text-gray-400 text-sm">
              {exp.period}
            </p>

            <p className="text-gray-300 mt-2">
              {exp.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}