import React from 'react';
import { AdProps } from '../types';

const AdUnit: React.FC<AdProps> = ({ size, className = '' }) => {
  let dimensions = '';
  let label = '';

  switch (size) {
    case 'banner':
      dimensions = 'w-full h-24';
      label = 'Leaderboard Ad (728x90)';
      break;
    case 'sidebar':
      dimensions = 'w-full h-[600px]';
      label = 'Skyscraper Ad (160x600)';
      break;
    case 'square':
      dimensions = 'w-full aspect-square max-w-[300px]';
      label = 'Medium Rectangle (300x250)';
      break;
  }

  return (
    <div className={`bg-gray-800 border-2 border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center p-4 text-gray-500 hover:bg-gray-750 transition-colors ${dimensions} ${className}`}>
      <span className="uppercase text-xs font-bold tracking-widest mb-2">Advertisement</span>
      <span className="text-sm text-center">{label}</span>
      <div className="mt-2 text-xs opacity-50">Space Available</div>
    </div>
  );
};

export default AdUnit;