import React, { useState } from "react";
import HeroSection from "./header";
import Portfolio from "./portfolliopage";
import Skill from "./skill";
import AboutMe from "./about";
import ContactForm from "./contact";
import Footer from "./footer";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = ["Home", "Portfolio", "Skills", "About", "Services", "Contact"];

  return (
   <>
    <nav className="bg-black h-300 text-white  top-0 left-0 w-full shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        
        <h1 className="text-3xl font-bold text-blue-600 cursor-pointer">DEVELOPER</h1>

        
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          {links.map((item, idx) => (
            <li key={idx} className="relative group cursor-pointer">
              {item}
              {/* underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger (SVG) */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
           
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 29 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      
      {isOpen && (
        <ul className="md:hidden bg-black text-center space-y-4 py-6 text-lg font-medium  border-gray-700">
          {links.map((item, idx) => (
            <li key={idx} className="relative group cursor-pointer block">
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      )}
  <HeroSection/>
  <Portfolio/>
  <Skill/>
  <AboutMe/>
  <ContactForm/>
  <Footer/>
    </nav>
     <br />

   </>
  );
}
 