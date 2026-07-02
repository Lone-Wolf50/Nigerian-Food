import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FaUserPlus } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Shared/Button';

export default function SignUp() {
  usePageTitle('Sign Up');
  const { isLoggedIn, signup } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Call mock auth signup
    signup(formData.name, formData.email);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-6 py-12 max-w-md mx-auto w-full z-10">
      
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 w-full flex flex-col gap-6 text-left shadow-2xl">
        
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
            <FaUserPlus size={20} />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Create an Account</h1>
            <p className="text-brand-textMuted text-xs mt-1">
              Join Huff & Puff to unlock premium food ordering rewards.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g. Jane Doe"
              className={`bg-brand-elevated border px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                errors.name ? 'border-brand-red' : 'border-brand-border'
              }`}
            />
            {errors.name && <span className="text-brand-red text-xs">{errors.name}</span>}
          </div>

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
              placeholder="e.g. jane@example.com"
              className={`bg-brand-elevated border px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                errors.email ? 'border-brand-red' : 'border-brand-border'
              }`}
            />
            {errors.email && <span className="text-brand-red text-xs">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Min 6 characters"
              className={`bg-brand-elevated border px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                errors.password ? 'border-brand-red' : 'border-brand-border'
              }`}
            />
            {errors.password && <span className="text-brand-red text-xs">{errors.password}</span>}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Re-enter password"
              className={`bg-brand-elevated border px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                errors.confirmPassword ? 'border-brand-red' : 'border-brand-border'
              }`}
            />
            {errors.confirmPassword && <span className="text-brand-red text-xs">{errors.confirmPassword}</span>}
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full mt-2">
            Create Account
          </Button>
        </form>

        <div className="text-center text-xs text-brand-textMuted">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-red hover:underline font-semibold">
            Log in
          </Link>
        </div>

      </div>

    </div>
  );
}
