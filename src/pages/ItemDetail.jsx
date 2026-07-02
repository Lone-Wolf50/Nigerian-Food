import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPlus, FaMinus, FaLeaf, FaShoppingBag, FaCalendarCheck } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { menuItems } from '../data/menu';
import { useCart } from '../context/CartContext';
import { useReservations } from '../context/ReservationContext';
import { useToast } from '../context/ToastContext';
import RatingStars from '../components/Shared/RatingStars';
import PriceTag from '../components/Shared/PriceTag';
import Button from '../components/Shared/Button';
import DishCard from '../components/Menu/DishCard';

export default function ItemDetail() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const { dispatch: cartDispatch } = useCart();
  const { isItemReserved, dispatch: resDispatch } = useReservations();
  const { showToast } = useToast();

  const [qty, setQty] = useState(1);

  const dish = menuItems.find((item) => item.id === itemId);

  usePageTitle(dish ? dish.name : 'Dish Details');

  if (!dish) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-md mx-auto z-10">
        <h3 className="font-serif font-bold text-2xl text-white mb-2">Dish not found</h3>
        <p className="text-brand-textMuted text-sm mb-6 leading-relaxed">
          The item you are looking for does not exist or has been removed from our menu.
        </p>
        <Button to="/menu">Back to Menu</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    cartDispatch({
      type: 'ADD_ITEM',
      payload: {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
        qty: qty,
      },
    });

    // Option to undo
    const handleUndo = () => {
      cartDispatch({
        type: 'REMOVE_ITEM',
        payload: dish.id,
      });
    };

    showToast(`Added ${qty} x ${dish.name} to cart!`, 'success', handleUndo);
  };

  const handleReserve = () => {
    if (isItemReserved(dish.id)) return;

    const reservation = {
      id: `res-${Date.now()}`,
      itemId: dish.id,
      name: dish.name,
      image: dish.image,
      dateReserved: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    resDispatch({
      type: 'ADD_RESERVATION',
      payload: reservation,
    });

    navigate('/reservation-confirmation');
  };

  const incrementQty = () => setQty((prev) => prev + 1);
  const decrementQty = () => setQty((prev) => Math.max(1, prev - 1));

  // Find 3 other items in same category, or simple slice if not enough
  const relatedDishes = menuItems
    .filter((item) => item.category === dish.category && item.id !== dish.id)
    .slice(0, 3);
  
  if (relatedDishes.length < 3) {
    const additional = menuItems
      .filter((item) => item.id !== dish.id && !relatedDishes.some(r => r.id === item.id))
      .slice(0, 3 - relatedDishes.length);
    relatedDishes.push(...additional);
  }

  const reserved = isItemReserved(dish.id);

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-16 max-w-7xl mx-auto z-10">
      
      {/* Back button */}
      <Link
        to="/menu"
        className="inline-flex items-center gap-2 text-brand-textMuted hover:text-white mb-8 transition-colors text-sm font-medium w-fit"
      >
        <FaArrowLeft size={12} />
        <span>Back to Menu</span>
      </Link>

      {/* Main product split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
        
        {/* Product Image Panel (cols 1-5) */}
        <div className="lg:col-span-5 flex justify-center w-full relative">
          <div className="absolute w-[250px] h-[250px] rounded-full bg-brand-red/5 blur-[50px] pointer-events-none"></div>
          
          <div className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-8 border-brand-card/90 shadow-2xl relative transition-transform duration-500 hover:scale-105 select-none">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
              }}
            />
          </div>
        </div>

        {/* Product Info Panel (cols 6-12) */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          
          {/* Category & Stock Labels */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-zinc-800 text-brand-textMuted border border-zinc-700/80 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              {dish.category}
            </span>
            {dish.limited && (
              <span className="bg-brand-red/10 text-brand-red border border-brand-red/40 px-3.5 py-1 rounded-full text-xs font-semibold animate-pulse">
                Only {dish.stock} left in stock!
              </span>
            )}
          </div>

          {/* Dish Title */}
          <h1 className="font-serif text-3xl md:text-4.5xl font-bold leading-tight text-white">
            {dish.name}
          </h1>

          {/* Review Stats */}
          <div className="flex items-center gap-3 py-1">
            <RatingStars rating={dish.rating} size={15} />
            <span className="text-zinc-500 text-sm font-medium">|</span>
            <span className="text-brand-textMuted text-sm font-medium">
              {dish.reviewCount} customer reviews
            </span>
          </div>

          {/* Price */}
          <div className="py-2 border-b border-brand-border/40">
            <PriceTag price={dish.price} size="lg" />
          </div>

          {/* Description */}
          <p className="text-brand-textMuted text-sm leading-relaxed">
            {dish.description}
          </p>

          {/* Ingredients list */}
          <div>
            <h3 className="font-serif font-semibold text-white text-base mb-2.5 flex items-center gap-2">
              <FaLeaf className="text-brand-red text-xs" />
              <span>Key Ingredients</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {dish.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-brand-card border border-brand-border/40 text-brand-textMuted text-xs"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Control Section (Quantity & Add to Cart / Reserve) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 pt-6 border-t border-brand-border/40">
            
            {/* Quantity Selector */}
            <div className="flex items-center justify-between border border-brand-border rounded-full p-1 bg-brand-card w-full sm:w-[130px] h-[52px]">
              <button
                onClick={decrementQty}
                className="w-10 h-10 rounded-full hover:bg-zinc-800/80 flex items-center justify-center text-brand-textMuted hover:text-white transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <FaMinus size={11} />
              </button>
              <span className="text-white font-medium select-none w-8 text-center text-sm">
                {qty}
              </span>
              <button
                onClick={incrementQty}
                className="w-10 h-10 rounded-full hover:bg-zinc-800/80 flex items-center justify-center text-brand-textMuted hover:text-white transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <FaPlus size={11} />
              </button>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              variant="primary"
              size="lg"
              className="flex-grow group h-[52px] w-full"
            >
              <span>Add to Cart</span>
              <FaShoppingBag className="ml-2.5 text-sm group-hover:translate-y-[-2px] transition-transform" />
            </Button>

            {/* Reserve Button (Only if limited: true) */}
            {dish.limited && (
              <Button
                onClick={handleReserve}
                variant="outline"
                size="lg"
                disabled={reserved}
                className="sm:w-fit h-[52px] w-full"
              >
                <FaCalendarCheck className="mr-2 text-sm" />
                <span>{reserved ? 'Already Reserved ✓' : 'Reserve Dish'}</span>
              </Button>
            )}

          </div>

        </div>
      </div>

      {/* RELATED DISHES SECTION */}
      <div className="border-t border-brand-border/40 pt-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-10 text-left">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedDishes.map((item) => (
            <DishCard key={item.id} dish={item} />
          ))}
        </div>
      </div>

    </div>
  );
}
