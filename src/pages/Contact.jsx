import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-slate-900">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">Contact</h2>
      <div className="max-w-3xl mx-auto bg-slate-800 p-8 rounded-lg shadow-lg space-y-6">
        <input type="text" placeholder="Name" className="w-full p-3 rounded bg-slate-700 text-white focus:outline-none"/>
        <input type="email" placeholder="Email" className="w-full p-3 rounded bg-slate-700 text-white focus:outline-none"/>
        <textarea placeholder="Message" className="w-full p-3 rounded bg-slate-700 text-white focus:outline-none"></textarea>
        <button className="bg-primary px-6 py-3 rounded hover:bg-accent transition">Send Message</button>
      </div>
    </section>
  );
}
