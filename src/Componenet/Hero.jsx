import React from "react";

export default function Hero() {
  return (
    <section className="bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto min-h-screen flex flex-col-reverse md:flex-row items-center justify-between px-6 py-10 gap-10">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <p className="uppercase tracking-[5px] text-[#B49B8A] font-semibold mb-4 text-sm md:text-base">Modern Web Solution </p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">Build Modern <br />Websites With <br />WebNest</h1>

          <p className="text-gray-600 text-base md:text-lg leading-7 md:leading-8 mt-6 max-w-xl mx-auto md:mx-0">
            From creative web design to powerful frontend development, WebNest helps individuals and businesses turn their ideas into modern digital experiences. We focus on clean design, fast
            performance, and responsive websites that work perfectly on every
            device.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-[#B49B8A] hover:bg-[#9F8676] text-white px-6 py-3 rounded-lg transition">Get Started</button>
            <button className="border border-[#B49B8A] text-[#B49B8A] px-6 py-3 rounded-lg hover:bg-[#B49B8A] hover:text-white transition">Learn More</button>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700"
            alt="Office"
            className="w-full max-w-md md:max-w-lg h-[300px] md:h-[500px] object-cover rounded-2xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}