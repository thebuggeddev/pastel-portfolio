import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  variant?: 'white' | 'green' | 'blue' | 'yellow';
  noPadding?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  title, 
  variant = 'white',
  noPadding = false
}) => {
  const bgColors = {
    white: 'bg-paper',
    green: 'bg-mint',
    blue: 'bg-soft-teal',
    yellow: 'bg-soft-yellow',
  };

  return (
    <div className={`relative border-2 border-ink rounded-xl shadow-comic ${bgColors[variant]} ${className}`}>
      {title && (
        <div className="border-b-2 border-ink px-4 py-2 bg-white/50 rounded-t-[10px] flex items-center justify-between">
            <h3 className="font-bold text-lg tracking-wide uppercase">{title}</h3>
            <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full border border-ink bg-soft-pink"></div>
                <div className="w-3 h-3 rounded-full border border-ink bg-soft-yellow"></div>
            </div>
        </div>
      )}
      <div className={noPadding ? '' : 'p-6'}>
        {children}
      </div>
    </div>
  );
};

export default Card;
