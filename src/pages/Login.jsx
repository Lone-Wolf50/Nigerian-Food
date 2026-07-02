import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FaSignInAlt } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Shared/Button';

export default function Login() {
  usePageTitle('Log In');
  const { isLoggedIn, login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  // Auth Redirect: If already logged in, bounce to /
  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Call mock auth login
    login(formData.email);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 py-12 max-w-md mx-auto w-full z-10">
      
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 w-full flex flex-col gap-6 text-left shadow-2xl">
        
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
            <FaSignInAlt size={18} />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Welcome Back</h1>
            <p className="text-brand-textMuted text-xs mt-1">
              Log in to order and view reservations.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g. john@example.com"
              className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                errors.email ? 'border-brand-red' : 'border-brand-border'
              }`}
            />
            {errors.email && <span className="text-brand-red text-xs">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs text-brand-red hover:underline">
                Forgot Password?
              </Link>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Your password"
              className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                errors.password ? 'border-brand-red' : 'border-brand-border'
              }`}
            />
            {errors.password && <span className="text-brand-red text-xs">{errors.password}</span>}
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full mt-2">
            Log In
          </Button>
        </form>

        <div className="text-center text-xs text-brand-textMuted">
          Don't have an account?{' '}
          <Link to="/signup" className="text-brand-red hover:underline font-semibold">
            Sign up
          </Link>
        </div>

      </div>

    </div>
  );
}
