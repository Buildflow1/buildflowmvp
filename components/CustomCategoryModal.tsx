import React, { useState } from 'react';
import Modal from './common/Modal';
import Button from './common/Button';

interface CustomCategory {
  name: string;
  color: string;
  description?: string;
}

interface CustomCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCategory: (category: CustomCategory) => void;
  existingCategories: string[];
}

const CustomCategoryModal: React.FC<CustomCategoryModalProps> = ({ 
  isOpen, onClose, onAddCategory, existingCategories 
}) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3B82F6'); // כחול כברירת מחדל
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  
  const handleSubmit = () => {
    setError('');
    
    if (!name.trim()) {
      setError('שם הקטגוריה הוא שדה חובה');
      return;
    }
    
    if (existingCategories.includes(name.trim())) {
      setError('קטגוריה בשם זה כבר קיימת');
      return;
    }
    
    onAddCategory({
      name: name.trim(),
      color,
      description: description.trim() || undefined
    });
    
    resetForm();
    onClose();
  };
  
  const resetForm = () => {
    setName('');
    setColor('#3B82F6');
    setDescription('');
    setError('');
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        resetForm();
        onClose();
      }}
      title="הוספת קטגוריה מותאמת אישית"
      footerContent={
        <>
          <Button variant="ghost" onClick={onClose}>
            ביטול
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            הוסף קטגוריה
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {error && (
          <div className="p-3 bg-red-100 text-red-700 border border-red-300 rounded-md">
            {error}
          </div>
        )}
        
        <div>
          <label htmlFor="categoryName" className="block text-sm font-medium text-gray-700">
            שם הקטגוריה <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="categoryName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        
        <div>
          <label htmlFor="categoryColor" className="block text-sm font-medium text-gray-700">
            צבע הקטגוריה
          </label>
          <div className="flex items-center mt-1">
            <input
              type="color"
              id="categoryColor"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-10 w-10 border border-gray-300 rounded-md"
            />
            <div 
              className="mr-3 h-6 w-16 rounded" 
              style={{ backgroundColor: color }}
            ></div>
            <span className="mr-2 text-sm text-gray-500">{color}</span>
          </div>
        </div>
        
        <div>
          <label htmlFor="categoryDescription" className="block text-sm font-medium text-gray-700">
            תיאור (אופציונלי)
          </label>
          <textarea
            id="categoryDescription"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            rows={3}
          />
        </div>
        
        <div className="mt-2">
          <div className="text-sm text-gray-500">תצוגה מקדימה:</div>
          <div className="mt-2 p-3 border border-gray-200 rounded-md">
            <span 
              className="inline-flex items-center rounded-md border px-2.5 py-1 text-sm font-medium"
              style={{ 
                backgroundColor: `${color}20`, // 20% opacity
                color: color,
                borderColor: `${color}40` // 40% opacity
              }}
            >
              {name || 'שם הקטגוריה'}
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CustomCategoryModal;