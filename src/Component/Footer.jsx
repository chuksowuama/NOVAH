import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">

        {/* School Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">Novah School</h2>
          <p className="text-sm leading-relaxed">
            Providing quality education in a safe, nurturing, and inspiring
            environment for academic excellence and character development.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/academics" className="hover:underline">Academics</Link></li>
            <li><Link to="/admissions" className="hover:underline">Admissions</Link></li>
            <li><Link to="/gallery" className="hover:underline">Gallery</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Academics */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Academics</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/academics">Nursery School</Link></li>
            <li><Link to="/academics">Primary School</Link></li>
            <li><Link to="/academics">Secondary School</Link></li>
            <li><Link to="/academics">Extra Curriculum</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-sm">Ikorodu, Lagos, Nigeria</p>
          <p className="text-sm mt-2">Phone: +234 800 000 0000</p>
          <p className="text-sm mt-2">Email: info@novahschool.com</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-gray-300">Facebook</a>
            <a href="#" className="hover:text-gray-300">Instagram</a>
            <a href="#" className="hover:text-gray-300">Twitter</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-tertiary mt-10 py-4 text-center text-sm">
        © {new Date().getFullYear()} Novah School. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;