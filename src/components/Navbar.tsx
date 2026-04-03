"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="fixed w-full z-50 top-0 transition-all duration-300 glass">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-outfit font-bold tracking-tight glow-text">
          IND DECOR<span className="text-amber-500">.</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="#about" className="hover:text-amber-500 transition-colors">About</Link>
          <Link href="#products" className="hover:text-amber-500 transition-colors">Collections</Link>
          <Link href="#contact" className="hover:text-amber-500 transition-colors">Contact</Link>
          <Link href="#products" className="px-5 py-2.5 rounded-full bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors">
            Shop Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12"></path>
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          <div className="flex flex-col py-6 px-6 space-y-6 text-center">
            <Link 
              href="#about" 
              className="text-lg font-medium hover:text-amber-500 transition-colors block"
              onClick={toggleMenu}
            >
              About
            </Link>
            <Link 
              href="#products" 
              className="text-lg font-medium hover:text-amber-500 transition-colors block"
              onClick={toggleMenu}
            >
              Collections
            </Link>
            <Link 
              href="#contact" 
              className="text-lg font-medium hover:text-amber-500 transition-colors block"
              onClick={toggleMenu}
            >
              Contact
            </Link>
            <Link 
              href="#products" 
              className="mt-4 mx-auto inline-block px-8 py-3 rounded-full bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors"
              onClick={toggleMenu}
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
