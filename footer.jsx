import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import logo from '../assets/KUCC-logo.png'; // Update filename to match your asset

const Footer = () => {
  const chaplaincyLinks = [
    { name: 'About us', to: '/about' },
    { name: 'Our community', to: '/community' },
    { name: 'Spiritual life', to: '/spiritual-life' },
  ];

  const connectedLinks = [
    { name: 'Events & announcements', to: '/events' },
    { name: 'Our church project', to: '/construction' },
    { name: 'Contact & visit', to: '/contact' },
  ];

  return (
    <footer className="w-full bg-soft-white text-dark-text border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={logo}
                alt="Kibabii University Logo"
                className="h-11 w-11 object-contain"
              />
              <span className="font-serif font-bold text-royal text-lg md:text-xl tracking-wide uppercase">
                Kibabii University
              </span>
            </Link>

            <p className="text-sm sm:text-base text-dark-text/75 leading-relaxed max-w-sm">
              Growing in faith. Building community.
              <br />
              Serving with love.
            </p>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-dark-text/65 pt-1">
              <MapPin className="w-4 h-4 text-dark-text/50 shrink-0" />
              <span>Bungoma, Kenya</span>
            </div>
          </div>

          {/* Our Chaplaincy Column */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-royal">
              Our chaplaincy
            </h3>
            <ul className="space-y-2.5 text-sm text-dark-text/75">
              {chaplaincyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="hover:text-university transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected Column */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-royal">
              Stay connected
            </h3>
            <ul className="space-y-2.5 text-sm text-dark-text/75">
              {connectedLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="hover:text-university transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-dark-text/65">
            <p>© 2026 Kibabii University Catholic Chaplaincy.</p>
            <p className="text-dark-text/55">
              Made for faith. Built for community.
            </p>
          </div>

          <p className="text-[11px] text-dark-text/45 leading-relaxed">
            Website concept · Illustrative artwork and project image. Schedules,
            contacts and donation details are pending verification.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;