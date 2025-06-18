import React, { useState } from 'react';
import { ChevronDownIcon, ChevronRightIcon } from './common/Icons';

export interface CategoryHierarchy {
  id: string;
  name: string;
  parentId?: string;
  children?: CategoryHierarchy[];
  count?: number;
}

interface CategoryHierarchyViewProps {
  categories: CategoryHierarchy[];
  onCategorySelect: (categoryId: string) => void;
  selectedCategoryId?: string;
}

const CategoryItem: React.FC<{
  category: CategoryHierarchy;
  level: number;
  onCategorySelect: (categoryId: string) => void;
  selectedCategoryId?: string;
}> = ({ category, level, onCategorySelect, selectedCategoryId }) => {
  const [isExpanded, setIsExpanded] = useState(level === 0);
  const hasChildren = category.children && category.children.length > 0;
  const isSelected = category.id === selectedCategoryId;
  
  return (
    <div className="select-none">
      <div 
        className={`flex items-center py-1 px-2 rounded-md cursor-pointer ${
          isSelected ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'
        }`}
        style={{ paddingRight: `${level * 16}px` }}
        onClick={() => onCategorySelect(category.id)}
      >
        {hasChildren && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="p-1 ml-1 rounded-full hover:bg-gray-200"
          >
            {isExpanded ? (
              <ChevronDownIcon className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronRightIcon className="h-4 w-4 text-gray-500" />
            )}
          </button>
        )}
        
        {!hasChildren && <div className="w-6"></div>}
        
        <span className="flex-grow">{category.name}</span>
        
        {category.count !== undefined && (
          <span className="text-xs bg-gray-200 text-gray-700 rounded-full px-2 py-0.5">
            {category.count}
          </span>
        )}
      </div>
      
      {hasChildren && isExpanded && (
        <div className="mr-2">
          {category.children.map(child => (
            <CategoryItem
              key={child.id}
              category={child}
              level={level + 1}
              onCategorySelect={onCategorySelect}
              selectedCategoryId={selectedCategoryId}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CategoryHierarchyView: React.FC<CategoryHierarchyViewProps> = ({
  categories,
  onCategorySelect,
  selectedCategoryId
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-medium mb-3">קטגוריות</h3>
      <div className="space-y-1">
        {categories.map(category => (
          <CategoryItem
            key={category.id}
            category={category}
            level={0}
            onCategorySelect={onCategorySelect}
            selectedCategoryId={selectedCategoryId}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryHierarchyView;