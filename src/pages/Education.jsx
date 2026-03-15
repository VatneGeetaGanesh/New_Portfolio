import React from "react";

const educationData = [
  {
    degree: "10th Class",
    institute: "Arya Vidyalaya, Borsuri",
    year: "2019",
  },
  {
    degree: "Diploma in IT",
    institute: "Puranmal Lahoti Government Polytechnic, Latur",
    year: "2022",
  },
  {
    degree: "BE in IT",
    institute: "PES Modern College of Engineering, Pune",
    year: "2025",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-slate-900">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">Education</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {educationData.map((edu, index) => (
          <div key={index} className="bg-slate-800 p-6 rounded-lg shadow hover-scale transition">
            <h3 className="text-2xl font-semibold">{edu.degree}</h3>
            <p className="text-gray-300">{edu.institute}</p>
            <p className="text-gray-400">{edu.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
