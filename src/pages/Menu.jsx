import React, { useState } from 'react';
import { FaUtensils } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import DishCard from '../components/Menu/DishCard';
import SectionTitle from '../components/Shared/SectionTitle';
import { menuItems } from '../data/menu';

export default function Menu() {
  usePageTitle('Menu');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Pasta', 'Grills', 'Salads', 'Desserts', 'Drinks', 'Specials'];

  const filteredDishes = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-20 max-w-7xl mx-auto z-10">
      
      {/* Title */}
      <SectionTitle
        subtitle="Satisfy Your Cravings"
        title="Our Exquisite Menu"
        align="center"
        className="mb-12"
      />

      {/* Category Pills / Filter bar */}
      <div className="flex items-center justify-start md:justify-center overflow-x-auto pb-4 mb-12 gap-3 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
              activeCategory === category
                ? 'bg-brand-red text-white shadow-lg shadow-red-950/20'
                : 'bg-brand-card hover:bg-brand-elevated text-brand-textMuted hover:text-white border border-brand-border'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Dishes Grid */}
      {filteredDishes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      ) : (
        /* Empty Category State */
        <div className="flex flex-col items-center justify-center text-center py-20 bg-brand-card border border-brand-border rounded-2xl p-8 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-brand-border flex items-center justify-center mb-6 text-brand-red">
            <FaUtensils size={24} />
          </div>
          <h3 className="font-serif font-bold text-xl text-white mb-2">
            No dishes in this category yet
          </h3>
          <p className="text-brand-textMuted text-sm leading-relaxed max-w-sm">
            We are currently refining our selection for the "{activeCategory}" menu. Check back shortly for premium creations!
          </p>
        </div>
      )}

    </div>
  );
}
