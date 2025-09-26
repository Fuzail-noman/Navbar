import React from "react";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between bg-black text-white px-10">
      
      {/* Left Content */}
      <div className="max-w-xl space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold leading-snug">
          Hello, It's Me <br />
          <span className="text-5xl md:text-7xl font-extrabold">
            ABDUL BASIT ARIF
          </span>
          <br />
          And I'm a <span className="text-blue-600">Frontend Developer</span>
        </h1>
        <p className="italic text-gray-300 text-lg">
          Hello! This is Abdul Basit, an enthusiast and passionate Junior Web
          Developer currently pursuing a degree in Software Engineering. I have
          a strong foundation in web technologies and a keen interest in
          creating intuitive and user-friendly web experiences.
        </p>
        <button className="rounded-full border border-white text-white px-6 py-3 hover:bg-white hover:text-black transition">
          Contact Me
        </button>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0 rounded-[50px] overflow-hidden shadow-lg">
        <img
          src="/abdul-basit.png"
          alt="Abdul Basit Arif"
          className="w-[350px] h-[450px] object-cover bg-black"
        />
      </div>
    </section>
  );
}
