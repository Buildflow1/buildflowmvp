import React from 'react';
import { StandardCategory, ComplianceChecklistItem, ChecklistItemStatus } from '../types';
import CategoryTag from './common/CategoryTag';

interface CategoryStatsProps {
  checklistItems: ComplianceChecklistItem[];
  onCategoryClick?: (category: StandardCategory) => void;
}

const CategoryStatsDashboard: React.FC<CategoryStatsProps> = ({ checklistItems, onCategoryClick }) => {
  // חישוב סטטיסטיקות לפי קטגוריה
  const categoryStats = Object.values(StandardCategory)
    .map(category => {
      const itemsInCategory = checklistItems.filter(item => item.category === category);
      
      if (itemsInCategory.length === 0) return null;
      
      const passedItems = itemsInCategory.filter(item => item.status === ChecklistItemStatus.PASS);
      const failedItems = itemsInCategory.filter(item => item.status === ChecklistItemStatus.FAIL);
      const pendingItems = itemsInCategory.filter(item => item.status === ChecklistItemStatus.PENDING);
      const naItems = itemsInCategory.filter(item => item.status === ChecklistItemStatus.NOT_APPLICABLE);
      
      const passRate = itemsInCategory.length - naItems.length > 0 
        ? (passedItems.length / (itemsInCategory.length - naItems.length)) * 100 
        : 0;
      
      return {
        category,
        total: itemsInCategory.length,
        passed: passedItems.length,
        failed: failedItems.length,
        pending: pendingItems.length,
        na: naItems.length,
        passRate: Math.round(passRate)
      };
    })
    .filter(Boolean);
  
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">סטטיסטיקות לפי קטגוריה</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoryStats.map(stat => (
          <div key={stat.category} className="bg-white p-4 rounded-lg shadow">
            <div className="flex justify-between items-center mb-2">
              <CategoryTag 
                category={stat.category} 
                size="md"
                onClick={onCategoryClick ? () => onCategoryClick(stat.category) : undefined}
              />
              <span className="font-bold text-lg">{stat.passRate}%</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
              <div 
                className={`h-2.5 rounded-full ${
                  stat.passRate > 80 ? 'bg-green-600' : 
                  stat.passRate > 50 ? 'bg-yellow-500' : 
                  'bg-red-600'
                }`}
                style={{ width: `${stat.passRate}%` }}
              ></div>
            </div>
            
            <div className="grid grid-cols-4 text-center text-sm">
              <div className="text-gray-800">
                <div className="font-bold">{stat.total}</div>
                <div>סה"כ</div>
              </div>
              <div className="text-green-600">
                <div className="font-bold">{stat.passed}</div>
                <div>עברו</div>
              </div>
              <div className="text-red-600">
                <div className="font-bold">{stat.failed}</div>
                <div>נכשלו</div>
              </div>
              <div className="text-yellow-600">
                <div className="font-bold">{stat.pending}</div>
                <div>ממתינים</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {categoryStats.length === 0 && (
        <div className="text-center p-8 text-gray-500">
          אין נתונים זמינים לתצוגה
        </div>
      )}
    </div>
  );
};

export default CategoryStatsDashboard;