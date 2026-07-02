import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-card border-t border-brand-border/40 text-brand-textMuted py-12 px-6 md:px-12 w-full mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <FaLeaf className="text-brand-red text-2xl group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-serif text-xl font-bold tracking-wider text-white">
              Huff & Puff
            </span>
          </Link>
          <p className="text-sm leading-relaxed">
            It's not just food, it's an experience. Crafting premium culinary journeys delivered straight to your door.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" className="hover:text-brand-red transition-colors text-white/80" aria-label="Facebook">
              <FaFacebook size={18} />
            </a>
            <a href="#" className="hover:text-brand-red transition-colors text-white/80" aria-label="Twitter">
              <FaTwitter size={18} />
            </a>
            <a href="#" className="hover:text-brand-red transition-colors text-white/80" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="hover:text-brand-red transition-colors text-white/80" aria-label="YouTube">
              <FaYoutube size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="font-serif text-white font-semibold mb-4 tracking-wider">Quick Links</h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-white transition-colors">Our Menu</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h3 className="font-serif text-white font-semibold mb-4 tracking-wider">Contact Info</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-brand-textMuted">
            <li>123 Culinary Boulevard</li>
            <li>Victoria Island, Lagos, Nigeria</li>
            <li className="text-white font-medium mt-1">order@huffandpuff.com</li>
            <li className="text-white font-medium">+234 (0) 800-HUFFPUFF</li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-white font-semibold tracking-wider">Newsletter</h3>
          <p className="text-sm">Subscribe to receive recipe insights and special menu launches.</p>
          <form className="flex items-center" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="bg-brand-elevated border border-brand-border px-4 py-2.5 rounded-l-full text-sm text-white focus:outline-none focus:border-brand-red w-full"
              required
            />
            <button
              type="submit"
              className="bg-brand-red hover:bg-brand-redHover text-white px-5 py-2.5 rounded-r-full text-sm font-semibold transition-colors cursor-pointer"
            >
              Join
            </button>
          </form>
        </div>

      </div>

      <hr className="border-brand-border/40 mb-6" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs gap-4">
        <span>&copy; {currentYear} Huff & Puff. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
