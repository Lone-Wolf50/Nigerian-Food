import React from 'react';
import { FaStar, FaLeaf, FaShoppingBag } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import Button from '../components/Shared/Button';
import DishCard from '../components/Menu/DishCard';
import SectionTitle from '../components/Shared/SectionTitle';
import { menuItems } from '../data/menu';

export default function Home() {
  usePageTitle('Home');

  // Select 4 dishes to show in the featured menu strip
  // E.g. pasta-1, pasta-2, grills-2, specials-1
  const featuredDishes = menuItems.filter(item => 
    ['pasta-1', 'pasta-2', 'grills-2', 'specials-1'].includes(item.id)
  );

  return (
    <div className="flex flex-col w-full pb-20 overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center px-6 md:px-12 py-12 md:py-20 max-w-7xl mx-auto w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Left Hero Content */}
          <div className="flex flex-col gap-6 md:gap-8 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/30 w-fit">
              <FaLeaf className="text-brand-red text-xs animate-bounce" />
              <span className="text-brand-red text-[11px] font-semibold uppercase tracking-widest">
                Culinary Perfection
              </span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white">
              It's Not Just Food, <br className="hidden md:inline" />
              <span className="text-brand-red relative">
                It's an Experience
                <svg className="absolute left-0 bottom-[-8px] w-full h-[8px] text-brand-red" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,7 C30,2 70,2 100,7" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="text-brand-textMuted text-sm md:text-base leading-relaxed">
              Indulge in a premium gastronomic journey. Our chefs combine traditional recipes with modern artistry to craft dishes that satisfy your cravings and delight your senses.
            </p>

            <div className="flex flex-row flex-wrap items-center gap-4">
              <Button to="/menu" variant="outline" size="lg">
                Dine Menu
              </Button>
              <Button to="/menu" variant="primary" size="lg" className="group">
                <span>Order Now</span>
                <FaShoppingBag className="ml-2 text-sm group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Review Snippet */}
            <div className="flex items-center gap-4 pt-4 border-t border-brand-border/40 w-fit">
              <div className="flex -space-x-3">
                <img
                  className="w-10 h-10 rounded-full border-2 border-brand-bg object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60"
                  alt="Customer"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-brand-bg object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60"
                  alt="Customer"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-brand-bg object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60"
                  alt="Customer"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-brand-starGold">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                  <span className="text-white text-sm font-semibold ml-1">4.9/5</span>
                </div>
                <span className="text-brand-textMuted text-xs font-medium">
                  Based on 1,500+ Happy Customer Reviews
                </span>
              </div>
            </div>

          </div>

          {/* Right Hero Image (Circular plate with floating leaf / tomato assets) */}
          <div className="relative flex justify-center items-center lg:h-[600px] select-none">
            {/* Background glowing circle */}
            <div className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] rounded-full bg-brand-red/10 blur-[60px] animate-pulse"></div>
            
            {/* Spinning background layout rings */}
            <div className="absolute w-[380px] h-[380px] md:w-[480px] md:h-[480px] border border-brand-border/20 rounded-full border-dashed animate-[spin_120s_linear_infinite]"></div>
            <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-brand-border/40 rounded-full border-dotted animate-[spin_60s_linear_infinite_reverse]"></div>

            {/* Floating leaf illustration top-right */}
            <div className="absolute top-[10%] right-[15%] w-12 h-12 text-emerald-500/80 animate-[bounce_4s_ease-in-out_infinite]">
              <FaLeaf className="w-full h-full rotate-45" />
            </div>

            {/* Floating leaf illustration bottom-left */}
            <div className="absolute bottom-[10%] left-[10%] w-10 h-10 text-emerald-600/60 animate-[bounce_5s_ease-in-out_infinite_1s]">
              <FaLeaf className="w-full h-full -rotate-12" />
            </div>

            {/* Circular Plate Image */}
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-8 border-brand-card/90 shadow-2xl relative z-10 transition-transform duration-500 hover:rotate-12">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"
                alt="Huff & Puff Signature Dish"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Small red decorative dots */}
            <span className="absolute top-1/4 left-[8%] w-3 h-3 bg-brand-red rounded-full animate-ping"></span>
            <span className="absolute bottom-1/3 right-[5%] w-4.5 h-4.5 bg-brand-red rounded-full opacity-60"></span>
            <span className="absolute bottom-[20%] right-[25%] w-2 h-2 bg-brand-red rounded-full"></span>
          </div>

        </div>
      </section>

      {/* FEATURED MENU STRIP */}
      <section className="relative px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto w-full z-10">
        <SectionTitle
          subtitle="Customer Favorites"
          title="Featured Dishes"
          align="center"
          className="mb-12"
        />

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="flex justify-center">
          <Button to="/menu" variant="outline" size="lg" className="px-10">
            Load More
          </Button>
        </div>
      </section>

    </div>
  );
}
