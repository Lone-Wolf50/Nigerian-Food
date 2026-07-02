import React from 'react';

export default function SectionTitle({
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center';
  const flexAlignment = align === 'left' ? 'items-start' : 'items-center';

  return (
    <div className={`flex flex-col ${flexAlignment} ${alignment} ${className}`}>
      {subtitle && (
        <span className="text-brand-red text-xs font-semibold tracking-widest uppercase mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-white relative">
        {title}
        <span className="inline-block w-2 h-2 rounded-full bg-brand-red ml-2 relative -top-1"></span>
      </h2>
      <div className="w-16 h-[2px] bg-brand-red/40 mt-3 rounded-full"></div>
    </div>
  );
}
