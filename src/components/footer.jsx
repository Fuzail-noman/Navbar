import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-10">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-blue-500 mb-4">DEVELOPER</h2>

        <div className="flex justify-center space-x-8 mb-4">
          <a
            href="https://www.linkedin.com/in/m-fuzail/"
            className="hover:text-blue-400 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </a>
          <a
            href="https://github.com/Fuzail-noman"
            className="hover:text-blue-400 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
       
        </div>

        <p className="text-sm text-gray-400">
          Copyright © 2025 All rights reserved | This Portfolio is made by <span className="font-semibold">Fuzail-raza</span>
        </p>
      </div>
    </footer>
  );
}
