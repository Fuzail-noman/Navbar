import React from "react";

export default function Skill() {
  const skills = [
    { name: "HTML/CSS", percent: 90 },
    { name: "JavaScript", percent: 50 },
    { name: "Reactjs", percent: 90 },
    { name: "Nodejs", percent: 30 },
    { name: "MongoDB", percent: 35 },

  ];

  return (
    <div className="bg-black text-white py-16 ">
     
      <h2 className="text-center text-4xl font-bold mb-2">
        My <span className="text-blue-400">Skills</span>
      </h2>
      <div className="flex justify-center mb-10">
        <div className="w-16 border-b-2 border-gray-400"></div>
      </div>

      {/* Skills List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-10 text-center">
        {skills.map((skill, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-blue-400">
              {skill.percent}
              <span className="text-white text-xl">%</span>
            </span>
            <p className="mt-2 text-lg font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
