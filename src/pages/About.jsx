import React from 'react';
import { FaLeaf, FaUtensils, FaAward, FaHeart } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import SectionTitle from '../components/Shared/SectionTitle';

export default function About() {
  usePageTitle('About Us');

  const values = [
    {
      icon: <FaUtensils className="text-brand-red" size={20} />,
      title: 'Premium Quality',
      desc: 'We source only the finest, freshest local and international ingredients to construct our culinary masterpieces.',
    },
    {
      icon: <FaAward className="text-brand-red" size={20} />,
      title: 'Master Craftsmanship',
      desc: 'Our culinary artists bring years of seasoned expertise, combining traditional techniques with innovative presentations.',
    },
    {
      icon: <FaHeart className="text-brand-red" size={20} />,
      title: 'Passion to Serve',
      desc: 'To us, food is a shared experience. We pour our passion and soul into every single meal that leaves our kitchen.',
    },
  ];

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto z-10 text-left px-6 md:px-12 py-12 md:py-20">
      
      <SectionTitle
        subtitle="Our Journey"
        title="About Huff & Puff"
        align="center"
        className="mb-16"
      />

      {/* Story grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        
        {/* Story details */}
        <div className="flex flex-col gap-6">
          <h2 className="font-serif text-3xl font-bold text-white leading-tight">
            Crafting Extraordinary <span className="text-brand-red">Culinary Art</span> Since 2018
          </h2>
          
          <p className="text-brand-textMuted text-sm leading-relaxed">
            Huff & Puff was born from a simple vision: to escape the ordinary. We believed that ordering food online shouldn't feel like a transaction—it should feel like an event. We set out to create a digital boutique kitchen that delivers restaurant-quality luxury directly to your home.
          </p>
          
          <p className="text-brand-textMuted text-sm leading-relaxed">
            Every recipe in our catalog has been tested, refined, and perfected over months. From the slow-cooked, rich beef ragu tossed with hand-rolled pappardelle to our peppered, smoky grilled specialties, we pay rigorous attention to texture, balance, and presentation.
          </p>

          <div className="flex items-center gap-3.5 mt-2 bg-brand-card border border-brand-border/40 p-4 rounded-2xl w-fit">
            <FaLeaf className="text-brand-red text-xl flex-shrink-0 animate-pulse" />
            <span className="text-white text-xs font-semibold uppercase tracking-wider">
              100% Organic & Sustainably Sourced Ingredients
            </span>
          </div>
        </div>

        {/* Decorative Image */}
        <div className="relative flex justify-center items-center">
          <div className="absolute w-[280px] h-[280px] rounded-full bg-brand-red/5 blur-[50px] pointer-events-none"></div>
          
          <div className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-8 border-brand-card/90 shadow-2xl relative select-none">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80"
              alt="Kitchen craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>

      {/* Values Grid */}
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-8 md:p-12">
        <h3 className="font-serif text-2xl font-bold text-center text-white mb-12">
          Our Core Values
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-4 bg-brand-elevated border border-brand-border/30 rounded-2xl p-6 hover:border-brand-red/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                {v.icon}
              </div>
              <h4 className="font-serif text-lg font-bold text-white">{v.title}</h4>
              <p className="text-brand-textMuted text-xs leading-relaxed max-w-[240px]">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
