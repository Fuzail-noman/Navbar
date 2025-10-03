
import React from "react";


import doctorImg from "../assets/react.svg";
import chatImg from "../assets/WhatsApp Image 2025-09-28 at 02.06.31.jpeg";
import blogImg from "../assets/react.svg";

const projects = [
  {
    title: "Doctor Appointment App MERN",
    description:
      "Revolutionizing Healthcare: Introducing my latest creation—a seamless MERN stack website for doctor appointments. 🚀 Bridging the gap between patients and healthcare with ReactJS, NodeJS, ExpressJS, and MongoDB. Your health, our priority.",
    image: doctorImg,
    link: "#",
  },
  {
    title: "Chat App on JS",
    description:
      '"Chat Application" that consists of many features through this different user can easily communicate with each other and also have a feature to create a group, etc. Using HTML/CSS , JavaScript for developing "Chat Application" user can access through their email ID for authentication use Firebase. This app is useful for many projects.',
    image: chatImg,
    link: "#",
  },
  {
    title: "Blog App",
    description:
      "BlogRise is a dynamic and user-friendly blog application that empowers writers and creators to share their thoughts, ideas, and experiences with the world. With an intuitive interface and seamless integration with Firebase, we've aimed to make the process of blogging as enjoyable as it is impactful.",
    image: blogImg,
    link: "#",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-16">
      <h2 className="text-4xl font-bold mb-12 text-center text-cyan-200 drop-shadow-lg">
        Portfolio
      </h2>

      <div className="grid gap-10 md:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-black border border-gray-800 rounded-xl overflow-hidden shadow-lg shadow-cyan-400/40 hover:scale-105 transition-transform duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-blue-400 mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-gray-300 mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Project Link
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

