import React, { useState } from 'react';
import { Project } from '../types';
import Modal from './common/Modal';
import Button from './common/Button';
import { PlusCircleIcon } from './common/Icons';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (projectDetails: Omit<Project, 'id' | 'stages' | 'currentStageId'>) => void;
}

const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onAddProject }) => {
  const [projectName, setProjectName] = useState('');
  const [projectAddress, setProjectAddress] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [estimatedCompletionDate, setEstimatedCompletionDate] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    setError(null);
    if (!projectName.trim() || !startDate || !estimatedCompletionDate) {
      setError('שם פרויקט, תאריך התחלה ותאריך סיום משוער הם שדות חובה.');
      return;
    }
    if (new Date(estimatedCompletionDate) < new Date(startDate)) {
        setError('תאריך סיום משוער חייב להיות לאחר תאריך ההתחלה.');
        return;
    }

    onAddProject({
      name: projectName.trim(),
      address: projectAddress.trim(),
      startDate,
      estimatedCompletionDate,
    });
    // onClose will be called by App.tsx after successful addition if needed, or we can call it here.
    // For now, let App.tsx handle closing via setIsNewProjectModalOpen(false)
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="יצירת פרויקט חדש"
      footerContent={
        <>
          <Button variant="ghost" onClick={onClose}>
            ביטול
          </Button>
          <Button onClick={handleSubmit} variant="primary" icon={<PlusCircleIcon />}>
            צור פרויקט
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {error && (
            <div className="p-3 bg-red-100 text-red-700 border border-red-300 rounded-md text-sm">
                {error}
            </div>
        )}
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-slate-700">
            שם הפרויקט
          </label>
          <input
            type="text"
            id="projectName"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="projectAddress" className="block text-sm font-medium text-slate-700">
            כתובת הפרויקט (אופציונלי)
          </label>
          <input
            type="text"
            id="projectAddress"
            value={projectAddress}
            onChange={(e) => setProjectAddress(e.target.value)}
            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-slate-700">
              תאריך התחלה
            </label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="estimatedCompletionDate" className="block text-sm font-medium text-slate-700">
              תאריך סיום משוער
            </label>
            <input
              type="date"
              id="estimatedCompletionDate"
              value={estimatedCompletionDate}
              onChange={(e) => setEstimatedCompletionDate(e.target.value)}
              className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default NewProjectModal;