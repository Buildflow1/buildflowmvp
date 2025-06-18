import React, { useState } from 'react';
import { Project } from '../types';
import Button from './common/Button';
import { PlusCircleIcon, BuildingIcon, MapPinIcon, CalendarIcon } from './common/Icons';

interface AddProjectViewProps {
  onAddProject: (projectDetails: Omit<Project, 'id' | 'stages' | 'currentStageId'>) => string; // Returns new project ID
}

const AddProjectView: React.FC<AddProjectViewProps> = ({ onAddProject }) => {
  const [projectName, setProjectName] = useState('');
  const [projectAddress, setProjectAddress] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [estimatedCompletionDate, setEstimatedCompletionDate] = useState('');
  const [projectType, setProjectType] = useState('מגורים');
  const [projectSize, setProjectSize] = useState('');
  const [projectBudget, setProjectBudget] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = () => {
    setError(null);
    setSuccessMessage(null);
    if (!projectName.trim() || !startDate || !estimatedCompletionDate) {
      setError('שם פרויקט, תאריך התחלה ותאריך סיום משוער הם שדות חובה.');
      return;
    }
    if (new Date(estimatedCompletionDate) < new Date(startDate)) {
        setError('תאריך סיום משוער חייב להיות לאחר תאריך ההתחלה.');
        return;
    }

    const newProjectId = onAddProject({
      name: projectName.trim(),
      address: projectAddress.trim(),
      startDate,
      estimatedCompletionDate,
      projectType,
      projectSize: projectSize ? parseInt(projectSize, 10) : undefined,
      projectBudget: projectBudget ? parseInt(projectBudget, 10) : undefined,
    });

    if (newProjectId) {
        setSuccessMessage(`פרויקט "${projectName.trim()}" נוצר בהצלחה! המערכת עברה לפרויקט החדש.`);
        // Clear form
        setProjectName('');
        setProjectAddress('');
        setStartDate(new Date().toISOString().split('T')[0]);
        setEstimatedCompletionDate('');
        setProjectType('מגורים');
        setProjectSize('');
        setProjectBudget('');
        // User will be switched to the new project automatically by App.tsx
        // Tab switching to 'overview' can be handled in Dashboard after this.
    } else {
        setError('אירעה שגיאה ביצירת הפרויקט. נסה שוב.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-xl max-w-2xl mx-auto">
      <h3 className="text-2xl font-semibold text-slate-800 mb-6 text-center">יצירת פרויקט חדש</h3>
      <div className="space-y-4">
        {error && (
            <div className="p-3 bg-red-100 text-red-700 border border-red-300 rounded-md text-sm">
                {error}
            </div>
        )}
        {successMessage && (
            <div className="p-3 bg-green-100 text-green-700 border border-green-300 rounded-md text-sm">
                {successMessage}
            </div>
        )}
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-slate-700">
            שם הפרויקט
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <BuildingIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="projectName"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="mt-1 block w-full pl-10 p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="projectAddress" className="block text-sm font-medium text-slate-700">
            כתובת הפרויקט
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPinIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="projectAddress"
              value={projectAddress}
              onChange={(e) => setProjectAddress(e.target.value)}
              className="mt-1 block w-full pl-10 p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="projectType" className="block text-sm font-medium text-slate-700">
              סוג פרויקט
            </label>
            <div className="relative">
              <select
                id="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="מגורים">מגורים</option>
                <option value="מסחרי">מסחרי</option>
                <option value="תעשייתי">תעשייתי</option>
                <option value="ציבורי">ציבורי</option>
                <option value="תשתיות">תשתיות</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="projectSize" className="block text-sm font-medium text-slate-700">
              גודל פרויקט (מ"ר)
            </label>
            <div className="relative">
              <input
                type="number"
                id="projectSize"
                value={projectSize}
                onChange={(e) => setProjectSize(e.target.value)}
                placeholder="הזן גודל במ״ר"
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
        
        <div>
          <label htmlFor="projectBudget" className="block text-sm font-medium text-slate-700">
            תקציב פרויקט (₪)
          </label>
          <div className="relative">
            <input
              type="number"
              id="projectBudget"
              value={projectBudget}
              onChange={(e) => setProjectBudget(e.target.value)}
              placeholder="הזן תקציב בש״ח"
              className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-slate-700">
              תאריך התחלה
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="date"
                id="startDate"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1 block w-full pl-10 p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="estimatedCompletionDate" className="block text-sm font-medium text-slate-700">
              תאריך סיום משוער
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="date"
                id="estimatedCompletionDate"
                value={estimatedCompletionDate}
                onChange={(e) => setEstimatedCompletionDate(e.target.value)}
                className="mt-1 block w-full pl-10 p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>
        </div>
        
        <div className="pt-4">
            <Button onClick={handleSubmit} variant="primary" size="lg" icon={<PlusCircleIcon />} className="w-full">
                צור פרויקט
            </Button>
        </div>
      </div>
    </div>
  );
};

export default AddProjectView;