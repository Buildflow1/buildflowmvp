import React, { useState } from 'react';
import { StandardCategory } from '../types';
import CategoryTag from './common/CategoryTag';

interface CategoryFilterProps {
  categories: StandardCategory[];
  onFilterChange: (selectedCategories: StandardCategory[]) => void;
  initialSelected?: StandardCategory[];
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ 
  categories, 
  onFilterChange, 
  initialSelected = [] 
}) => {
  const [selectedCategories, setSelectedCategories] = useState<StandardCategory[]>(initialSelected);
  
  const toggleCategory = (category: StandardCategory) => {
    const newSelection = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    
    setSelectedCategories(newSelection);
    onFilterChange(newSelection);
  };
  
  return (
    <div className="mb-4">
      <h3 className="text-sm font-medium text-gray-700 mb-2">סינון לפי קטגוריה:</h3>
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <CategoryTag
            key={category}
            category={category}
            size="md"
            onClick={() => toggleCategory(category)}
          />
        ))}
      </div>
      {selectedCategories.length > 0 && (
        <div className="mt-2 flex items-center">
          <span className="text-sm text-gray-500 ml-2">
            {selectedCategories.length} קטגוריות נבחרו
          </span>
          <button
            onClick={() => {
              setSelectedCategories([]);
              onFilterChange([]);
            }}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            נקה בחירה
          </button>
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;