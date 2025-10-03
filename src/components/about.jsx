import React from "react";
import fuzail from "../assets/WhatsApp Image 2025-09-28 at 02.06.31.jpeg"
import cv from "../assets/My Resume (5).pdf"
export default function AboutMe() {
  return (
    <div className="bg-black text-white py-16">
      
      <h2 className="text-center text-4xl font-bold mb-2">
        About <span className="text-blue-400">Me</span>
      </h2>
      <div className="flex justify-center mb-10">
        <div className="w-16 border-b-2 border-gray-400"></div>
      </div>

  
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 items-center">
     
        <div className="mt-10 md:mt-10 rounded-[50px] overflow-hidden shadow-lg">
              <img
                src={fuzail}
                alt="fuzail"
                className="w-[350px] h-[450px] object-cover bg-black"
              />
            </div>


        <div>
          <h3 className="text-2xl font-semibold text-blue-400 mb-4">
            We Can Serves
          </h3>
          <p className="text-gray-200 leading-relaxed mb-6">
 Hello! This is M. Fuzail Raza, a passionate MERN Stack Developer skilled in building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. I specialize in developing scalable, responsive, and user-friendly applications with expertise in both front-end and back-end technologies.
          </p>

        
          <a
            href={cv}
            download
            className="px-6 py-2 border-2 border-white rounded-full text-white hover:bg-white hover:text-black transition duration-300"
          >
            Download CV
          </a>
        </div>
      </div>
    </div>
  );
}
