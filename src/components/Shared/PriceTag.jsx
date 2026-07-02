import React from 'react';
import { formatPrice } from '../../utils/formatPrice';

export default function PriceTag({ price, className = '', size = 'md' }) {
  const sizeClasses = {
    sm: 'text-sm font-medium',
    md: 'text-lg font-semibold',
    lg: 'text-2xl font-bold',
  };

  return (
    <span className={`text-brand-red font-serif tracking-wide ${sizeClasses[size]} ${className}`}>
      {formatPrice(price)}
    </span>
  );
}
