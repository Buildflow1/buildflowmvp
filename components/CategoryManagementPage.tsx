import React, { useState, useEffect } from 'react';
import { StandardCategory } from '../types';
import Button from './common/Button';
import CategoryTag from './common/CategoryTag';
import CustomCategoryModal from './CustomCategoryModal';
import CategoryHierarchyView, { CategoryHierarchy } from './CategoryHierarchyView';
import { PlusCircleIcon, PencilIcon, TrashIcon } from './common/Icons';

interface CustomCategory {
  id: string;
  name: string;
  color: string;
  description?: string;
}

const CategoryManagementPage: React.FC = () => {
  const [customCategories, setCustomCategories] = useState<CustomCategory[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  
  // מבנה היררכי לדוגמה
  const categoryHierarchy: CategoryHierarchy[] = [
    {
      id: 'planning',
      name: 'תכנון ורישוי',
      count: 5,
      children: [
        { id: StandardCategory.PLANNING_PERMITS, name: 'תכנון ורישוי', count: 3 },
        { id: 'architecture', name: 'אדריכלות', count: 2 }
      ]
    },
    {
      id: 'execution',
      name: 'ביצוע',
      count: 12,
      children: [
        { id: StandardCategory.SITE_PREPARATION, name: 'הכנת אתר', count: 2 },
        { id: StandardCategory.EXCAVATION, name: 'חפירות', count: 1 },
        { id: StandardCategory.FOUNDATIONS, name: 'עבודות יסוד', count: 3 },
        { id: StandardCategory.FRAMEWORK_SKELETON, name: 'עבודות שלד', count: 4 },
        { id: StandardCategory.EXTERIOR_WALLS, name: 'עבודות קירות חוץ', count: 2 }
      ]
    },
    {
      id: 'systems',
      name: 'מערכות',
      count: 8,
      children: [
        { id: StandardCategory.FLOOR_FINISHING_SYSTEMS, name: 'מערכות קומה', count: 8 }
      ]
    },
    {
      id: 'finishing',
      name: 'גמרים',
      count: 6,
      children: [
        { id: StandardCategory.INTERIOR_FINISHES, name: 'עבודות גמר פנים', count: 4 },
        { id: StandardCategory.LANDSCAPING, name: 'עבודות נוף וסביבה', count: 2 }
      ]
    },
    {
      id: 'inspections',
      name: 'בדיקות ואישורים',
      count: 7,
      children: [
        { id: StandardCategory.FINAL_INSPECTIONS, name: 'בדיקות סופיות', count: 5 },
        { id: StandardCategory.DOCUMENTATION, name: 'תיעוד ומסמכים', count: 2 }
      ]
    },
    {
      id: 'standards',
      name: 'תקנים ודרישות',
      count: 15,
      children: [
        { id: StandardCategory.SAFETY, name: 'בטיחות', count: 5 },
        { id: StandardCategory.QUALITY, name: 'איכות', count: 3 },
        { id: StandardCategory.ACCESSIBILITY, name: 'נגישות', count: 2 },
        { id: StandardCategory.ENVIRONMENT, name: 'איכות סביבה', count: 3 },
        { id: StandardCategory.ENERGY_SAVING, name: 'חיסכון אנרגיה', count: 2 }
      ]
    },
    {
      id: 'custom',
      name: 'קטגוריות מותאמות אישית',
      count: customCategories.length,
      children: customCategories.map(cat => ({ id: cat.id, name: cat.name }))
    }
  ];
  
  const handleAddCustomCategory = (category: Omit<CustomCategory, 'id'>) => {
    const newCategory = {
      ...category,
      id: `custom-${Date.now()}`
    };
    setCustomCategories([...customCategories, newCategory]);
  };
  
  const handleDeleteCategory = (categoryId: string) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק קטגוריה זו?')) {
      setCustomCategories(customCategories.filter(cat => cat.id !== categoryId));
    }
  };
  
  const allCategoryNames = [
    ...Object.values(StandardCategory),
    ...customCategories.map(cat => cat.name)
  ];
  
  const filteredStandardCategories = Object.values(StandardCategory).filter(
    cat => cat.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredCustomCategories = customCategories.filter(
    cat => cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">ניהול קטגוריות</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <CategoryHierarchyView 
            categories={categoryHierarchy}
            onCategorySelect={setSelectedCategoryId}
            selectedCategoryId={selectedCategoryId}
          />
        </div>
        
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">קטגוריות</h2>
              <div className="flex space-x-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="חיפוש קטגוריות..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <Button 
                  variant="primary" 
                  size="sm"
                  icon={<PlusCircleIcon />}
                  onClick={() => setIsAddModalOpen(true)}
                >
                  הוסף קטגוריה
                </Button>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">קטגוריות מערכת</h3>
              <div className="flex flex-wrap gap-2">
                {filteredStandardCategories.map(category => (
                  <CategoryTag key={category} category={category} />
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">קטגוריות מותאמות אישית</h3>
              {filteredCustomCategories.length > 0 ? (
                <div className="space-y-2">
                  {filteredCustomCategories.map(category => (
                    <div key={category.id} className="flex items-center justify-between p-2 border border-gray-200 rounded-md">
                      <div className="flex items-center">
                        <span 
                          className="inline-flex items-center rounded-md border px-2.5 py-1 text-sm font-medium mr-2"
                          style={{ 
                            backgroundColor: `${category.color}20`,
                            color: category.color,
                            borderColor: `${category.color}40`
                          }}
                        >
                          {category.name}
                        </span>
                        {category.description && (
                          <span className="text-sm text-gray-500">{category.description}</span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          className="p-1 text-gray-500 hover:text-gray-700"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-8 text-gray-500 border border-dashed border-gray-300 rounded-md">
                  {searchQuery ? 'לא נמצאו קטגוריות מותאמות אישית התואמות לחיפוש' : 'אין קטגוריות מותאמות אישית'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <CustomCategoryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCategory={handleAddCustomCategory}
        existingCategories={allCategoryNames}
      />
    </div>
  );
};

export default CategoryManagementPage;