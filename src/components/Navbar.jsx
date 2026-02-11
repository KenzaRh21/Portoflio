import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// Icônes SVG
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Classe pour le lien actif
  const linkClass = (path) =>
    `transition ${
      pathname === path
        ? "text-teal-500 font-medium"
        : "text-gray-600 hover:text-gray-900"
    }`;

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">
            K
          </div>
          <span className="text-xl font-semibold">Kenza.</span>
        </div>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className={linkClass("/")}>Home</Link>
          <Link to="/about" className={linkClass("/about")}>About</Link>
          <Link to="/skills" className={linkClass("/skills")}>Skills</Link>
          <Link to="/projects" className={linkClass("/projects")}>Projects</Link>
          <Link to="/experience" className={linkClass("/experience")}>Experience</Link>
          <Link to="/contact" className={linkClass("/contact")}>Contact</Link>
        </div>

        {/* Bouton Contact desktop */}
        <button 
          onClick={() => navigate('/contact')}
          className="hidden md:block bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
        >
          Contact Me
        </button>

        {/* Bouton menu mobile */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Menu mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden py-4 space-y-4">
          <Link to="/" className="block text-teal-500 font-medium">Home</Link>
          <Link to="/about" className="block text-gray-600 hover:text-gray-900">About</Link>
          <Link to="/skills" className="block text-gray-600 hover:text-gray-900">Skills</Link>
          <Link to="/projects" className="block text-gray-600 hover:text-gray-900">Projects</Link>
          <Link to="/experience" className="block text-gray-600 hover:text-gray-900">Experience</Link>
          <Link to="/contact" className="block text-gray-600 hover:text-gray-900">Contact</Link>
          <button 
            onClick={() => {
              navigate('/contact');
              setMobileMenuOpen(false);
            }}
            className="w-full bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
          >
            Contact Me
          </button>
        </div>
      )}
    </nav>
  );
}