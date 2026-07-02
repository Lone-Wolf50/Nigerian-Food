import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLock } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import Button from '../components/Shared/Button';

export default function ResetPassword() {
  usePageTitle('Reset Password');
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let timeoutId;
    if (submitted) {
      // Auto navigate to login page after 2.5 seconds
      timeoutId = setTimeout(() => {
        navigate('/login');
      }, 2500);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [submitted, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!password) {
      newErrors.password = 'New password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitted(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 py-12 max-w-md mx-auto w-full z-10">
      
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 w-full flex flex-col gap-6 text-left shadow-2xl">
        
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
            <FaLock size={16} />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">New Password</h1>
            <p className="text-brand-textMuted text-xs mt-1">
              Please choose a new, secure password.
            </p>
          </div>
        </div>

        {submitted ? (
          /* Success Screen */
          <div className="bg-emerald-950/40 border border-emerald-500/50 p-4 rounded-xl text-center flex flex-col gap-2 animate-fade-in">
            <span className="text-emerald-400 font-semibold text-sm">Password Reset Successful!</span>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Your password has been updated. Redirecting to the Login page...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* New Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                New Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: '' }));
                }}
                placeholder="Min 6 characters"
                className={`bg-brand-elevated border px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  errors.password ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.password && <span className="text-brand-red text-xs">{errors.password}</span>}
            </div>

            {/* Confirm New Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                }}
                placeholder="Confirm password"
                className={`bg-brand-elevated border px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  errors.confirmPassword ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.confirmPassword && <span className="text-brand-red text-xs">{errors.confirmPassword}</span>}
            </div>

            <Button type="submit" variant="primary" size="md" className="w-full mt-2">
              Reset Password
            </Button>
          </form>
        )}

      </div>

    </div>
  );
}
