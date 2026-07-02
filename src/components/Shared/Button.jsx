import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  to,
  className = '',
  disabled = false,
  ...props
}) {
  const baseStyle = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 transform active:scale-95 focus:outline-none select-none cursor-pointer';
  
  const variants = {
    primary: 'bg-brand-red hover:bg-brand-redHover text-white shadow-lg shadow-red-950/20 hover:shadow-red-600/20 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none',
    outline: 'border-2 border-brand-border hover:border-white text-white bg-transparent disabled:border-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed disabled:transform-none',
    ghost: 'text-brand-textMuted hover:text-white bg-transparent disabled:text-zinc-600 disabled:cursor-not-allowed disabled:transform-none',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm tracking-wide',
    lg: 'px-8 py-4 text-base tracking-wider',
  };

  const combinedClasses = `${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    if (disabled) {
      return (
        <span className={`${combinedClasses} cursor-not-allowed`} {...props}>
          {children}
        </span>
      );
    }
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={combinedClasses}
      disabled={disabled}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
