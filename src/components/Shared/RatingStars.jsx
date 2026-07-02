import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function RatingStars({ rating, size = 16, className = '' }) {
  const stars = [];
  const floorRating = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  for (let i = 1; i <= 5; i++) {
    if (i <= floorRating) {
      stars.push(<FaStar key={i} className="text-amber-400" size={size} />);
    } else if (i === floorRating + 1 && hasHalf) {
      stars.push(<FaStarHalfAlt key={i} className="text-amber-400" size={size} />);
    } else {
      stars.push(<FaRegStar key={i} className="text-zinc-600" size={size} />);
    }
  }

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {stars}
    </div>
  );
}
