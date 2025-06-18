
import React, { useState } from 'react';
import { BudgetItem, Expense, User, DocumentCategory, Project } from '../types'; // Added Project
import Button from './common/Button';
import Modal from './common/Modal';
import { PlusCircleIcon, BriefcaseIcon, EyeIcon } from './common/Icons';
import { DOCUMENT_CATEGORY_OPTIONS } from '../constants';


interface BudgetViewProps {
  budgetItems: BudgetItem[];
  expenses: Expense[];
  onAddBudgetItem: (item: Omit<BudgetItem, 'id' | 'projectId'>) => void;
  onAddExpense: (item: Omit<Expense, 'id' | 'projectId'>) => void;
  allUsers: User[];
  currentProject: Project | null; // Changed from projectId to currentProject
}

const BudgetView: React.FC<BudgetViewProps> = ({
  budgetItems,
  expenses,
  onAddBudgetItem,
  onAddExpense,
  allUsers,
  currentProject,
}) => {
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  const initialBudgetItemState = {
    name: '',
    description: '',
    category: 'כללי',
    budgetedAmount: 0,
  };
  const [newBudgetItemData, setNewBudgetItemData] = useState<Omit<BudgetItem, 'id' | 'projectId' | 'contractorOrSupplierId'>>(initialBudgetItemState);

  const initialExpenseState = {
    description: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    category: 'הוצאה כללית' as DocumentCategory | 'הוצאה כללית',
    budgetItemId: '',
    supplierName: '',
  };
  const [newExpenseData, setNewExpenseData] = useState<Omit<Expense, 'id' | 'projectId' | 'paidByUserId' | 'invoiceNumber' | 'receiptUrl'>>(initialExpenseState);
  
  const handleBudgetInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setNewBudgetItemData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : value }));
  };

  const handleExpenseInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setNewExpenseData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : (name === 'category' ? value as (DocumentCategory | 'הוצאה כללית') : value) }));
  };
  
  const handleAddBudgetItem = () => {
    if(!newBudgetItemData.name || newBudgetItemData.budgetedAmount <=0 || !currentProject) {
        alert("שם סעיף, סכום תקציב תקינים ובחירת פרויקט הם חובה.");
        return;
    }
    onAddBudgetItem(newBudgetItemData);
    setIsBudgetModalOpen(false);
    setNewBudgetItemData(initialBudgetItemState);
  };

  const handleAddExpense = () => {
     if(!newExpenseData.description || newExpenseData.amount <=0 || !currentProject) {
        alert("תיאור הוצאה, סכום תקין ובחירת פרויקט הם חובה.");
        return;
    }
    onAddExpense(newExpenseData);
    setIsExpenseModalOpen(false);
    setNewExpenseData(initialExpenseState);
  };

  const totalBudgeted = budgetItems.reduce((sum, item) => sum + item.budgetedAmount, 0);
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const budgetBalance = totalBudgeted - totalSpent;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-slate-700 flex items-center">
            <BriefcaseIcon className="w-6 h-6 mr-2 rtl:ml-2 rtl:mr-0 text-blue-500" />
            ניהול תקציב והוצאות
          </h3>
          <div className="flex space-x-2 space-x-reverse mt-3 sm:mt-0">
            <Button onClick={() => setIsBudgetModalOpen(true)} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
              הוסף סעיף תקציב
            </Button>
            <Button onClick={() => setIsExpenseModalOpen(true)} variant="secondary" icon={<PlusCircleIcon />} disabled={!currentProject}>
              הוסף הוצאה
            </Button>
          </div>
        </div>

        {!currentProject ? (
            <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל תקציב והוצאות.</p>
        ) : (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-center">
                <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-700">סך התקציב</p>
                    <p className="text-2xl font-bold text-blue-600">₪{totalBudgeted.toLocaleString()}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm text-red-700">סך ההוצאות</p>
                    <p className="text-2xl font-bold text-red-600">₪{totalSpent.toLocaleString()}</p>
                </div>
                <div className={`${budgetBalance >= 0 ? 'bg-green-50' : 'bg-orange-50'} p-4 rounded-lg`}>
                    <p className={`text-sm ${budgetBalance >= 0 ? 'text-green-700' : 'text-orange-700'}`}>מאזן</p>
                    <p className={`text-2xl font-bold ${budgetBalance >= 0 ? 'text-green-600' : 'text-orange-600'}`}>₪{budgetBalance.toLocaleString()}</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="border p-4 rounded-md bg-slate-50">
                    <h4 className="text-lg font-semibold text-slate-600 mb-3">סעיפי תקציב</h4>
                    {budgetItems.length === 0 ? <p className="text-slate-500">אין סעיפי תקציב.</p> : (
                        <ul className="space-y-2 max-h-80 overflow-y-auto">
                            {budgetItems.map(item => (
                                <li key={item.id} className="p-3 bg-white border rounded-md shadow-sm">
                                    <div className="flex justify-between">
                                        <span className="font-medium text-slate-800">{item.name} ({item.category})</span>
                                        <span className="font-semibold text-blue-600">₪{item.budgetedAmount.toLocaleString()}</span>
                                    </div>
                                    {item.description && <p className="text-xs text-slate-500">{item.description}</p>}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="border p-4 rounded-md bg-slate-50">
                    <h4 className="text-lg font-semibold text-slate-600 mb-3">הוצאות רשומות</h4>
                    {expenses.length === 0 ? <p className="text-slate-500">אין הוצאות רשומות.</p> : (
                        <ul className="space-y-2 max-h-80 overflow-y-auto">
                            {expenses.map(expense => (
                                <li key={expense.id} className="p-3 bg-white border rounded-md shadow-sm">
                                    <div className="flex justify-between">
                                        <span className="font-medium text-slate-800">{expense.description}</span>
                                        <span className="font-semibold text-red-600">₪{expense.amount.toLocaleString()}</span>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        תאריך: {new Date(expense.date).toLocaleDateString('he-IL')} | קטגוריה: {expense.category}
                                        {expense.budgetItemId && ` | סעיף תקציבי: ${budgetItems.find(bi => bi.id === expense.budgetItemId)?.name || 'לא ידוע'}`}
                                    </p>
                                    {expense.supplierName && <p className="text-xs text-slate-500">ספק: {expense.supplierName}</p>}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </>
        )}
      </div>

      {isBudgetModalOpen && currentProject && (
        <Modal isOpen={isBudgetModalOpen} onClose={() => setIsBudgetModalOpen(false)} title="הוספת סעיף תקציב"
            footerContent={<><Button variant="ghost" onClick={() => setIsBudgetModalOpen(false)}>ביטול</Button><Button onClick={handleAddBudgetItem}>הוסף סעיף</Button></>}
        >
            <form className="space-y-3 text-sm">
                <div>
                    <label className="block font-medium">שם הסעיף</label>
                    <input type="text" name="name" value={newBudgetItemData.name} onChange={handleBudgetInputChange} className="w-full p-2 border rounded-md"/>
                </div>
                <div>
                    <label className="block font-medium">תיאור (אופציונלי)</label>
                    <textarea name="description" value={newBudgetItemData.description} onChange={handleBudgetInputChange} rows={2} className="w-full p-2 border rounded-md"/>
                </div>
                 <div>
                    <label className="block font-medium">קטגוריה</label>
                    <input type="text" name="category" value={newBudgetItemData.category} onChange={handleBudgetInputChange} className="w-full p-2 border rounded-md"/>
                </div>
                <div>
                    <label className="block font-medium">סכום מתוקצב (₪)</label>
                    <input type="number" name="budgetedAmount" value={newBudgetItemData.budgetedAmount} onChange={handleBudgetInputChange} className="w-full p-2 border rounded-md"/>
                </div>
            </form>
        </Modal>
      )}

      {isExpenseModalOpen && currentProject && (
        <Modal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} title="הוספת הוצאה חדשה"
            footerContent={<><Button variant="ghost" onClick={() => setIsExpenseModalOpen(false)}>ביטול</Button><Button onClick={handleAddExpense}>הוסף הוצאה</Button></>}
        >
             <form className="space-y-3 text-sm">
                <div>
                    <label className="block font-medium">תיאור ההוצאה</label>
                    <input type="text" name="description" value={newExpenseData.description} onChange={handleExpenseInputChange} className="w-full p-2 border rounded-md"/>
                </div>
                <div>
                    <label className="block font-medium">סכום (₪)</label>
                    <input type="number" name="amount" value={newExpenseData.amount} onChange={handleExpenseInputChange} className="w-full p-2 border rounded-md"/>
                </div>
                <div>
                    <label className="block font-medium">תאריך</label>
                    <input type="date" name="date" value={newExpenseData.date} onChange={handleExpenseInputChange} className="w-full p-2 border rounded-md"/>
                </div>
                 <div>
                    <label className="block font-medium">קטגוריה</label>
                    <select name="category" value={newExpenseData.category} onChange={handleExpenseInputChange} className="w-full p-2 border rounded-md">
                        <option value="הוצאה כללית">הוצאה כללית</option>
                        {DOCUMENT_CATEGORY_OPTIONS.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block font-medium">שייך לסעיף תקציבי (אופציונלי)</label>
                    <select name="budgetItemId" value={newExpenseData.budgetItemId} onChange={handleExpenseInputChange} className="w-full p-2 border rounded-md" disabled={budgetItems.length === 0}>
                        <option value="">ללא שיוך</option>
                        {budgetItems.map(bi => <option key={bi.id} value={bi.id}>{bi.name}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block font-medium">שם ספק (אופציונלי)</label>
                    <input type="text" name="supplierName" value={newExpenseData.supplierName} onChange={handleExpenseInputChange} className="w-full p-2 border rounded-md"/>
                </div>
            </form>
        </Modal>
      )}
    </div>
  );
};

export default BudgetView;
