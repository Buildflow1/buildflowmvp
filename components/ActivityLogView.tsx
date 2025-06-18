import React, { useState, useMemo } from 'react';
import { ActivityLogEntry, User, UserRole, Project } from '../types'; // Added Project
import Button from './common/Button';
import { UserCircleIcon, ArrowLeftIcon, ArrowRightIcon, CalendarDaysIcon, ClipboardDocumentListIcon } from './common/Icons'; 

interface ActivityLogViewProps {
  activityLog: ActivityLogEntry[];
  allUsers: User[];
  currentProject: Project | null; // Added currentProject, can be used for context or filtering
}

const formatDateKey = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const getDisplayDate = (dateKey: string, todayKey: string, yesterdayKey: string): string => {
  if (dateKey === todayKey) return `היום, ${new Date(dateKey).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  if (dateKey === yesterdayKey) return `אתמול, ${new Date(dateKey).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  return new Date(dateKey).toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};


const ActivityLogView: React.FC<ActivityLogViewProps> = ({ activityLog, allUsers, currentProject }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const today = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => formatDateKey(today), [today]);
  
  const yesterday = useMemo(() => {
      const y = new Date(today);
      y.setDate(y.getDate() - 1);
      return y;
  }, [today]);
  const yesterdayKey = useMemo(() => formatDateKey(yesterday), [yesterday]);


  const groupedLogEntries = useMemo(() => {
    const selectedDateKey = formatDateKey(selectedDate);
    // Optional: Filter by currentProject.id if needed:
    // const projectFilteredLog = currentProject ? activityLog.filter(entry => entry.projectId === currentProject.id) : activityLog;
    const projectFilteredLog = activityLog; // Show all project activities for now.

    return projectFilteredLog
      .filter(entry => formatDateKey(new Date(entry.timestamp)) === selectedDateKey)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [activityLog, selectedDate, currentProject]);

  const changeDate = (offset: number) => {
    setSelectedDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setDate(newDate.getDate() + offset);
      return newDate;
    });
  };
  
  const setToToday = () => {
      setSelectedDate(new Date());
  }

  const getUserProfilePicture = (userId: string): string | undefined => {
    return allUsers.find(u => u.id === userId)?.profilePictureUrl;
  }
  
  const getProjectNameById = (projectId: string): string => {
    // Assuming `projects` list is available or passed if needed for cross-project view
    // For now, just use projectId if name not found or relevant
    if(currentProject && currentProject.id === projectId) return currentProject.name;
    // If we had a list of all projects available:
    // const project = allProjects.find(p => p.id === projectId);
    // return project ? project.name : projectId;
    return `(פרויקט ${projectId.substring(0,6)}...)`;
  }


  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h3 className="text-xl font-semibold text-slate-700 flex items-center">
          <ClipboardDocumentListIcon className="w-6 h-6 mr-2 rtl:ml-2 rtl:mr-0 text-blue-500" />
          יומן פעילות מערכת
        </h3>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Button onClick={() => changeDate(-1)} variant="ghost" size="sm" icon={<ArrowRightIcon className="w-4 h-4"/>}>
            יום קודם
          </Button>
          <Button onClick={setToToday} variant="ghost" size="sm" disabled={formatDateKey(selectedDate) === todayKey}>
            היום
          </Button>
          <Button onClick={() => changeDate(1)} variant="ghost" size="sm" icon={<ArrowLeftIcon className="w-4 h-4"/>} disabled={formatDateKey(selectedDate) === todayKey}>
             יום הבא
          </Button>
           <input 
            type="date" 
            value={formatDateKey(selectedDate)}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            className="p-1.5 border border-slate-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h4 className="text-lg font-medium text-slate-600 mb-3">
          {getDisplayDate(formatDateKey(selectedDate), todayKey, yesterdayKey)}
        </h4>
        {groupedLogEntries.length === 0 ? (
          <p className="text-slate-500 text-center py-8">אין פעולות מתועדות עבור תאריך זה.</p>
        ) : (
          <ul className="space-y-4">
            {groupedLogEntries.map(entry => (
              <li key={entry.id} className="flex items-start space-x-3 space-x-reverse pb-3 border-b border-slate-100 last:border-b-0">
                {getUserProfilePicture(entry.userId) ? (
                    <img src={getUserProfilePicture(entry.userId)} alt={entry.userName} className="w-10 h-10 rounded-full object-cover flex-shrink-0"/>
                ) : (
                    <UserCircleIcon className="w-10 h-10 text-slate-400 flex-shrink-0" />
                )}
                <div className="flex-grow">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <span className="font-semibold">{entry.userName}</span> ({entry.userRole}) {entry.description}
                    {/* Display project name if it's different from currentProject or if no currentProject */}
                    {(!currentProject || entry.projectId !== currentProject.id) && 
                        <span className="text-xs text-slate-400"> (בפרויקט: {getProjectNameById(entry.projectId)})</span>
                    }
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {new Date(entry.timestamp).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ActivityLogView;