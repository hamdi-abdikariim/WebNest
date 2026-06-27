import React from "react";

export default function About() {
  return (
    <section className="bg-[#B49B8A] mt-24 py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-[3px] text-gray-800 mb-6">About Us</h2>
        <p className="text-white text-base md:text-lg leading-relaxed tracking-wide">We are a modern web development team focused on building clean,
          fast, and responsive websites using React and Tailwind CSS.</p>
        <button className="mt-8 bg-[#C5C6B6] hover:bg-[#9F8676] text-white px-6 py-3 rounded-lg transition duration-300 font-bold">Learn More</button>
      </div>
    </section>
  );
}