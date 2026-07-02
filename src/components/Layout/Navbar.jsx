import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaLeaf, FaShoppingBag, FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../Shared/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { cartCount } = useCart();
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeStyle = ({ isActive }) =>
    isActive
      ? 'text-brand-red font-medium transition-colors'
      : 'text-brand-textMuted hover:text-white transition-colors';

  return (
    <nav className="sticky top-0 z-40 glassmorphism border-b border-brand-border/40 py-4 px-6 md:px-12 w-full transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group select-none">
          <FaLeaf className="text-brand-red text-2xl transform group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-serif text-xl font-bold tracking-wider text-white">
            Huff & Puff
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} className={activeStyle}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Actions (Cart, Auth, Mobile toggle) */}
        <div className="flex items-center gap-4">
          
          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative p-2.5 rounded-full hover:bg-zinc-800/60 transition-colors text-white cursor-pointer"
            aria-label="View Cart"
          >
            <FaShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Account / Auth Buttons */}
          <div className="hidden md:block relative">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 text-brand-textMuted hover:text-white cursor-pointer py-1.5 px-3 rounded-full hover:bg-zinc-800/40 transition-colors"
                >
                  <FaUserCircle size={24} className="text-brand-red" />
                  <span className="text-sm font-medium max-w-[120px] truncate">
                    {user?.name}
                  </span>
                </button>

                {showDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowDropdown(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-brand-border rounded-2xl py-2 shadow-2xl z-20 animate-fade-in">
                      <Link
                        to="/reservations"
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2 text-sm text-brand-textMuted hover:text-white hover:bg-zinc-800 transition-colors"
                      >
                        My Reservations
                      </Link>
                      <hr className="border-brand-border my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-brand-red hover:bg-zinc-800 transition-colors cursor-pointer"
                      >
                        Log Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-sm text-brand-textMuted hover:text-white transition-colors"
                >
                  Log In
                </Link>
                <Button to="/signup" size="sm">
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white hover:text-brand-red transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 top-[73px] bg-black/60 backdrop-blur-sm z-30 md:hidden"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute top-[73px] left-0 right-0 bg-zinc-950/95 border-b border-brand-border py-6 px-8 flex flex-col gap-6 md:hidden z-30 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-lg py-2 ${
                      isActive ? 'text-brand-red font-medium' : 'text-brand-textMuted hover:text-white'
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <hr className="border-brand-border" />

            <div className="flex flex-col gap-4">
              {isLoggedIn ? (
                <>
                  <div className="flex items-center gap-2 text-white py-1">
                    <FaUserCircle size={22} className="text-brand-red" />
                    <span className="font-medium truncate">{user?.name}</span>
                  </div>
                  <Link
                    to="/reservations"
                    onClick={() => setIsOpen(false)}
                    className="text-brand-textMuted hover:text-white py-2"
                  >
                    My Reservations
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="w-full text-left text-brand-red font-semibold py-2 cursor-pointer"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-center text-brand-textMuted hover:text-white py-2 text-sm font-medium"
                  >
                    Log In
                  </Link>
                  <Button
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="w-full"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
