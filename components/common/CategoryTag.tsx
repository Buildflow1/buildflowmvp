import React from 'react';
import { StandardCategory } from '../../types';

interface CategoryTagProps {
  category: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const categoryColors: Record<string, string> = {
  [StandardCategory.SAFETY]: 'bg-red-100 text-red-800 border-red-200',
  [StandardCategory.QUALITY]: 'bg-blue-100 text-blue-800 border-blue-200',
  [StandardCategory.ACCESSIBILITY]: 'bg-purple-100 text-purple-800 border-purple-200',
  [StandardCategory.ENVIRONMENT]: 'bg-green-100 text-green-800 border-green-200',
  [StandardCategory.ENERGY_SAVING]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [StandardCategory.GENERAL]: 'bg-gray-100 text-gray-800 border-gray-200',
  [StandardCategory.PLANNING_PERMITS]: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  [StandardCategory.SITE_PREPARATION]: 'bg-orange-100 text-orange-800 border-orange-200',
  [StandardCategory.EXCAVATION]: 'bg-amber-100 text-amber-800 border-amber-200',
  [StandardCategory.FOUNDATIONS]: 'bg-lime-100 text-lime-800 border-lime-200',
  [StandardCategory.CONCRETE_CASTING]: 'bg-teal-100 text-teal-800 border-teal-200',
  [StandardCategory.FRAMEWORK_SKELETON]: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  [StandardCategory.EXTERIOR_WALLS]: 'bg-sky-100 text-sky-800 border-sky-200',
  [StandardCategory.FLOOR_FINISHING_SYSTEMS]: 'bg-violet-100 text-violet-800 border-violet-200',
  [StandardCategory.INTERIOR_FINISHES]: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  [StandardCategory.LANDSCAPING]: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  [StandardCategory.FINAL_INSPECTIONS]: 'bg-rose-100 text-rose-800 border-rose-200',
  [StandardCategory.DOCUMENTATION]: 'bg-slate-100 text-slate-800 border-slate-200',
};

export const CategoryTag: React.FC<CategoryTagProps> = ({ category, size = 'md', onClick }) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5'
  };
  
  const colorClass = categoryColors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  const cursorClass = onClick ? 'cursor-pointer hover:opacity-80' : '';
  
  return (
    <span 
      className={`inline-flex items-center rounded-md border ${colorClass} ${sizeClasses[size]} font-medium ${cursorClass}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {category}
    </span>
  );
};

export default CategoryTag;