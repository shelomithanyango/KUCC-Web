import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Heart, Menu, X } from 'lucide-react';
import logo from '../assets/KUCC-logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', to: '/', end: true },
    { name: 'About Us', to: '/about' },
    { name: 'Our Community', to: '/community' },
    { name: 'Spiritual Life', to: '/spiritual-life' },
    { name: 'Events', to: '/events' },
    { name: 'Construction', to: '/construction' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Announcement / Info Bar */}
      <div className="bg-soft-white border-b border-gray-200 text-xs text-dark-text/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <p className="italic">A home for faith. A family for life.</p>

          <div className="flex items-center space-x-6">
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-royal" />
              Kibabii University, Bungoma, Kenya
            </span>
            <Link
              to="/contact"
              className="hover:text-royal transition-colors font-medium"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            alt="Kibabii University Logo"
            className="h-12 w-12 object-contain"
          />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-royal text-lg md:text-xl leading-tight tracking-wide">
              KIBABII UNIVERSITY
            </span>
            <span className="text-[10px] md:text-xs font-semibold tracking-widest text-dark-text/70 uppercase">
              Catholic Chaplaincy
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-royal font-semibold'
                    : 'text-dark-text hover:text-university'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Give Button */}
          <Link
            to="/construction"
            className="inline-flex items-center gap-2 bg-royal hover:bg-university text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors shadow-xs"
          >
            <Heart className="w-4 h-4" />
            <span>Give</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-md text-dark-text hover:bg-soft-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={link.end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-soft-white text-royal font-semibold border-l-4 border-gold'
                    : 'text-dark-text hover:bg-soft-white hover:text-university'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-2">
            <Link
              to="/construction"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-royal hover:bg-university text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span>Give</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;