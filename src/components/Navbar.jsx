import React from 'react'
import { useState } from "react";
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          MyWebsite
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
         <Link to="/"><p>Home</p></Link>
         <Link to="about"><p>About</p></Link>
         <Link to="contact"><p>Contact</p></Link>
         <Link to="services"><p>Services</p></Link>
         
          
          
          
          
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-3 text-gray-700 font-medium">
          <Link to="/"><p>Home</p></Link>
         <Link to="/about"><p>About</p></Link>
         <Link to="/services"><p>Services</p></Link>
         <Link to="/contact"><p>Contact</p></Link>
        </div>
      )}
    </nav>
  );
}
