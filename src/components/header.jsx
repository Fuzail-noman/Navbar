import React, { useEffect, useState } from "react";
import fuzail from "../assets/WhatsApp Image 2025-09-28 at 02.06.31.jpeg"

export default function HeroSection() {

   const roles = ["Frontend Developer", "Back end Developer" , "MERN Stack Developer"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [forward, setForward] = useState(true);

  useEffect(() => {
    if (index === roles.length) return;
    if (subIndex === roles[index].length + 1 && forward) {
      setForward(false);
      return;
    }
    if (subIndex === 0 && !forward) {
      setForward(true);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (forward ? 1 : -1));
    }, forward ? 120 : 60);

    return () => clearTimeout(timeout);
  }, [subIndex, index, forward]);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between bg-black text-white px-10">
      
      {/* Left Content */}
      <div className="max-w-160 space-y-3">
        <h1 className="text-4xl md:text-6xl font-bold leading-snug">
      Hello, It's Me <br />
      <span className="text-5xl md:text-7xl font-extrabold">M Fuzail Raza</span>
      <br />
      And I'm a{" "}
      <span className="text-cyan-400">{roles[index].substring(0, subIndex)}</span>
    </h1>
        <p className="italic text-gray-300 text-lg">
          Hello! This is M Fuzail Raza,"I am a MERN Stack Developer skilled in building full-stack web applications using MongoDB, Express.js, React.js, and Node.js."
          I develop scalable, responsive, and user-friendly applications with expertise in both front-end and back-end technologies.".
        </p>
        <button className="rounded-full border border-white text-white px-6 py-3 hover:bg-white hover:text-black transition">
          Contact Me
        </button>
      </div>

     
      <div className="mt-10 md:mt-10 rounded-[50px] overflow-hidden shadow-lg">
        <img
          src={fuzail}
          alt="Abdul Basit Arif"
          className="w-[350px] h-[450px] object-cover bg-black"
        />
      </div>
    </section>
  );
}




 


