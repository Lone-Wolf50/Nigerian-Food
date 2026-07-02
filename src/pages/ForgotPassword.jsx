import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaKey } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import Button from '../components/Shared/Button';

export default function ForgotPassword() {
  usePageTitle('Forgot Password');
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let timeoutId;
    if (submitted) {
      // Auto navigate to reset password page after 2 seconds for demo flow
      timeoutId = setTimeout(() => {
        navigate('/reset-password');
      }, 2000);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [submitted, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email address is required');
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 py-12 max-w-md mx-auto w-full z-10">
      
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 w-full flex flex-col gap-6 text-left shadow-2xl">
        
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
            <FaKey size={16} />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Reset Password</h1>
            <p className="text-brand-textMuted text-xs mt-1">
              Enter your email and we'll send you a password reset link.
            </p>
          </div>
        </div>

        {submitted ? (
          /* Inline Confirmation */
          <div className="bg-emerald-950/40 border border-emerald-500/50 p-4 rounded-xl text-center flex flex-col gap-2">
            <span className="text-emerald-400 font-semibold text-sm">Reset Link Sent!</span>
            <p className="text-zinc-400 text-xs leading-relaxed">
              If an account exists with that email, a password reset link has been dispatched. Redirecting to reset page...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="e.g. john@example.com"
                className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  error ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {error && <span className="text-brand-red text-xs">{error}</span>}
            </div>

            <Button type="submit" variant="primary" size="md" className="w-full">
              Send Reset Link
            </Button>
          </form>
        )}

        <div className="text-center text-xs text-brand-textMuted">
          <Link to="/login" className="text-brand-red hover:underline font-semibold">
            Back to Log In
          </Link>
        </div>

      </div>

    </div>
  );
}
