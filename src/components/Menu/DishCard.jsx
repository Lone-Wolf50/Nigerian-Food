import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import RatingStars from '../Shared/RatingStars';
import PriceTag from '../Shared/PriceTag';

export default function DishCard({ dish }) {
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { showToast } = useToast();

  const handleCardClick = () => {
    navigate(`/menu/${dish.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Avoid triggering card navigation
    
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
        qty: 1,
      },
    });

    // Setup Undo callback
    const handleUndo = () => {
      dispatch({
        type: 'REMOVE_ITEM',
        payload: dish.id,
      });
    };

    showToast(`Added ${dish.name} to cart!`, 'success', handleUndo);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-brand-card hover:bg-brand-elevated border border-brand-border/60 hover:border-brand-red/30 rounded-2xl p-5 flex flex-col items-center text-center cursor-pointer transition-all duration-300 transform glow-hover select-none group w-full relative"
    >
      {/* Limited stock label */}
      {dish.limited && (
        <span className="absolute top-4 left-4 bg-brand-red/20 text-brand-red border border-brand-red/40 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider">
          Limited Stock
        </span>
      )}

      {/* Circular food image */}
      <div className="mt-6 w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden mb-5 border-4 border-brand-border/80 group-hover:border-brand-red/40 transition-colors duration-300 shadow-2xl relative flex-shrink-0">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            // Fallback SVG placeholder image in case image is missing
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=60';
          }}
        />
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-2">
        <RatingStars rating={dish.rating} size={13} />
        <span className="text-zinc-500 text-xs">({dish.reviewCount})</span>
      </div>

      {/* Title */}
      <h3 className="font-serif font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-brand-red transition-colors duration-300">
        {dish.name}
      </h3>

      {/* Description preview */}
      <p className="text-brand-textMuted text-xs line-clamp-2 mb-4 leading-relaxed max-w-[220px]">
        {dish.description}
      </p>

      {/* Footer (Price & Add button) */}
      <div className="flex items-center justify-between w-full mt-auto pt-2 border-t border-brand-border/40">
        <PriceTag price={dish.price} size="md" />
        <button
          onClick={handleAddToCart}
          className="w-10 h-10 rounded-full bg-brand-red hover:bg-brand-redHover text-white flex items-center justify-center transition-all duration-300 transform hover:rotate-90 hover:scale-110 shadow-lg cursor-pointer"
          aria-label={`Add ${dish.name} to cart`}
        >
          <FaPlus size={14} />
        </button>
      </div>
    </div>
  );
}
