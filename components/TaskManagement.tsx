
import React, { useState, useMemo } from 'react';
import { Task, User, TaskStatus, TaskPriority, UserRole, Stage, Notification, NotificationType, Project } from '../types'; // Added Project
import { TASK_STATUS_OPTIONS, TASK_PRIORITY_OPTIONS } from '../constants';
import Button from './common/Button';
import Modal from './common/Modal';
import { PlusCircleIcon, PencilSquareIcon, TrashIcon, UserCircleIcon, CalendarDaysIcon, CheckCircleIcon, EllipsisVerticalIcon, ClipboardDocumentListIcon } from './common/Icons';

interface TaskManagementProps {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'createdAt' | 'projectId'>) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  currentUser: User;
  currentProject: Project | null; // Changed from projectId to currentProject
  allUsers: User[];
  stages: Stage[]; 
  notifications: Notification[];
}

const TaskManagement: React.FC<TaskManagementProps> = ({ tasks, onAddTask, onUpdateTask, onDeleteTask, currentUser, currentProject, allUsers, stages, notifications }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filterAssignee, setFilterAssignee] = useState<string>('all'); 
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [filterStage, setFilterStage] = useState<string>('all');


  const initialNewTaskState = {
    title: '',
    description: '',
    assignedToUserId: '',
    stageId: '',
    dueDate: '',
    plannedStartDate: '',
    status: TaskStatus.NEW,
    priority: TaskPriority.MEDIUM,
  };
  const [newTaskData, setNewTaskData] = useState<Omit<Task, 'id' | 'createdAt' | 'projectId' | 'createdByUserId' | 'durationDays' | 'dependencies' | 'actualStartDate' | 'actualEndDate'>>(initialNewTaskState);

  const handleOpenModal = (task?: Task) => {
    if (!currentProject) return; // Don't open modal if no project
    if (task) {
      setEditingTask(task);
      setNewTaskData({
        title: task.title,
        description: task.description || '',
        assignedToUserId: task.assignedToUserId || '',
        stageId: task.stageId || '',
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        plannedStartDate: task.plannedStartDate ? new Date(task.plannedStartDate).toISOString().split('T')[0] : '',
        status: task.status,
        priority: task.priority,
      });
    } else {
      setEditingTask(null);
      setNewTaskData(initialNewTaskState);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    setNewTaskData(initialNewTaskState);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewTaskData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitTask = () => {
    if (!newTaskData.title || !currentProject) return; 

    const taskPayload = {
      ...newTaskData,
      createdByUserId: currentUser.id,
      dueDate: newTaskData.dueDate || undefined,
      plannedStartDate: newTaskData.plannedStartDate || undefined,
      stageId: newTaskData.stageId || undefined,
      status: newTaskData.status as TaskStatus, // Ensure correct type
      priority: newTaskData.priority as TaskPriority, // Ensure correct type
    };
    
    if (editingTask) {
      onUpdateTask({ ...editingTask, ...taskPayload });
    } else {
      onAddTask(taskPayload);
    }
    handleCloseModal();
  };
  
  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
        onDeleteTask(taskId);
    }
  }

  const getAssigneeName = (userId?: string) => {
    if (!userId) return 'לא משויך';
    return allUsers.find(u => u.id === userId)?.name || 'משתמש לא ידוע';
  };
  
  const getStageName = (stageId?: string) => {
    if(!stageId) return 'לא משויך לשלב';
    return stages.find(s => s.id === stageId)?.name || 'שלב לא ידוע';
  }

  const getUnreadAssigneeNotificationCount = (assigneeId?: string): number => {
    if (!assigneeId || !notifications || !currentProject) return 0;
    return notifications.filter(n =>
      n.projectId === currentProject.id &&
      !n.isRead &&
      n.userId === assigneeId &&
      (
        n.type === NotificationType.NEW_TASK_ASSIGNED ||
        n.type === NotificationType.TASK_STATUS_UPDATED ||
        n.type === NotificationType.ISSUE_ASSIGNED || 
        n.type === NotificationType.ISSUE_STATUS_UPDATED
      )
    ).length;
  };

  const priorityColorClass = (priority: TaskPriority) => {
    if (priority === TaskPriority.HIGH) return 'bg-red-100 text-red-700';
    if (priority === TaskPriority.MEDIUM) return 'bg-yellow-100 text-yellow-700';
    return 'bg-blue-100 text-blue-700';
  };

  const statusColorClass = (status: TaskStatus) => {
    if (status === TaskStatus.COMPLETED) return 'bg-green-100 text-green-700';
    if (status === TaskStatus.REJECTED) return 'bg-red-200 text-red-800';
    if (status === TaskStatus.IN_PROGRESS || status === TaskStatus.PENDING_REVIEW) return 'bg-blue-100 text-blue-700';
    return 'bg-slate-100 text-slate-700';
  };

  const filteredTasks = useMemo(() => {
    if (!currentProject) return [];
    return tasks.filter(task => {
      const assigneeMatch = filterAssignee === 'all' || 
                            (filterAssignee === 'currentUser' && task.assignedToUserId === currentUser.id) ||
                            task.assignedToUserId === filterAssignee;
      const statusMatch = filterStatus === 'all' || task.status === filterStatus;
      const stageMatch = filterStage === 'all' || task.stageId === filterStage;
      return assigneeMatch && statusMatch && stageMatch && task.projectId === currentProject.id;
    });
  }, [tasks, filterAssignee, filterStatus, filterStage, currentUser.id, currentProject]);

  const canManageTasks = currentUser.role === UserRole.PROJECT_MANAGER || currentUser.role === UserRole.FOREMAN;


  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h3 className="text-xl font-semibold text-slate-700">ניהול משימות</h3>
        <div className="flex gap-2 flex-wrap">
           <select value={filterAssignee} onChange={(e) => setFilterAssignee(e.target.value)} className="p-2 border border-slate-300 rounded-md text-sm">
                <option value="all">כל המשויכים</option>
                <option value="currentUser">משויך אלי</option>
                {allUsers.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as TaskStatus | 'all')} className="p-2 border border-slate-300 rounded-md text-sm">
                <option value="all">כל הסטטוסים</option>
                {TASK_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <select value={filterStage} onChange={(e) => setFilterStage(e.target.value)} className="p-2 border border-slate-300 rounded-md text-sm" disabled={stages.length === 0}>
                <option value="all">כל השלבים</option>
                {stages.map(stage => <option key={stage.id} value={stage.id}>{stage.name}</option>)}
            </select>
        </div>
        {canManageTasks && (
            <Button onClick={() => handleOpenModal()} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
            הוסף משימה
            </Button>
        )}
      </div>

      {!currentProject ? (
        <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל משימות.</p>
      ) : filteredTasks.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין משימות להצגה לפי הסינון הנוכחי.</p>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map(task => {
            const assigneeUnreadCount = getUnreadAssigneeNotificationCount(task.assignedToUserId);
            return (
            <div key={task.id} className="border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600">{task.title}</h4>
                  {task.description && <p className="text-sm text-slate-600 mt-1">{task.description}</p>}
                </div>
                <div className="flex space-x-1 space-x-reverse">
                    { (canManageTasks || task.createdByUserId === currentUser.id || task.assignedToUserId === currentUser.id) &&
                        <Button size="sm" variant="ghost" onClick={() => handleOpenModal(task)} aria-label="ערוך משימה" icon={<PencilSquareIcon className="w-4 h-4" />}>
                          <></>
                        </Button>
                    }
                    { canManageTasks &&
                        <Button size="sm" variant="ghost" onClick={() => handleDeleteTask(task.id)} className="text-red-500 hover:text-red-700" aria-label="מחק משימה" icon={<TrashIcon className="w-4 h-4" />}>
                           <></>
                        </Button>
                    }
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                <div className="flex items-center">
                  <UserCircleIcon className="w-4 h-4 text-slate-400 mr-1.5 rtl:ml-1.5 rtl:mr-0" />
                  <span className="text-slate-500 mr-1 rtl:ml-1 rtl:mr-0">משויך:</span>
                  <span className="font-medium text-slate-700">{getAssigneeName(task.assignedToUserId)}</span>
                  {assigneeUnreadCount > 0 && (
                    <span className="ml-2 rtl:mr-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {assigneeUnreadCount > 9 ? '9+' : assigneeUnreadCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center">
                  <ClipboardDocumentListIcon className="w-4 h-4 text-slate-400 mr-1.5 rtl:ml-1.5 rtl:mr-0" />
                  <span className="text-slate-500 mr-1 rtl:ml-1 rtl:mr-0">שלב:</span>
                  <span className="font-medium text-slate-700">{getStageName(task.stageId)}</span>
                </div>
                <div className="flex items-center">
                  <CalendarDaysIcon className="w-4 h-4 text-slate-400 mr-1.5 rtl:ml-1.5 rtl:mr-0" />
                  <span className="text-slate-500 mr-1 rtl:ml-1 rtl:mr-0">ת.יעד:</span>
                  <span className="font-medium text-slate-700">{task.dueDate ? new Date(task.dueDate).toLocaleDateString('he-IL') : 'לא הוגדר'}</span>
                </div>
                {task.plannedStartDate && (
                    <div className="flex items-center">
                        <CalendarDaysIcon className="w-4 h-4 text-slate-400 mr-1.5 rtl:ml-1.5 rtl:mr-0" />
                        <span className="text-slate-500 mr-1 rtl:ml-1 rtl:mr-0">ת.התחלה:</span>
                        <span className="font-medium text-slate-700">{new Date(task.plannedStartDate).toLocaleDateString('he-IL')}</span>
                    </div>
                )}
                <div className="flex items-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColorClass(task.priority)}`}>{task.priority}</span>
                </div>
                 <div className="flex items-center col-span-2 sm:col-span-1">
                   <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColorClass(task.status)}`}>{task.status}</span>
                </div>

                 { (canManageTasks || task.assignedToUserId === currentUser.id) && task.status !== TaskStatus.COMPLETED && task.status !== TaskStatus.REJECTED && (
                    <select
                        value={task.status}
                        onChange={(e) => onUpdateTask({ ...task, status: e.target.value as TaskStatus })}
                        className="p-1 border border-slate-300 rounded-md text-xs focus:ring-blue-500 focus:border-blue-500"
                    >
                        {TASK_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                 )}
              </div>
               <p className="text-xs text-slate-400 mt-2">נוצר ב: {new Date(task.createdAt).toLocaleDateString('he-IL')} ע"י {getAssigneeName(task.createdByUserId)}</p>
               {task.updatedAt && <p className="text-xs text-slate-400 mt-1">עודכן ב: {new Date(task.updatedAt).toLocaleDateString('he-IL')}</p>}
            </div>
          )})}
        </div>
      )}

      {isModalOpen && currentProject && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingTask ? 'עריכת משימה' : 'הוספת משימה חדשה'}
          footerContent={
            <>
              <Button variant="ghost" onClick={handleCloseModal}>ביטול</Button>
              <Button variant="primary" onClick={handleSubmitTask} icon={editingTask ? <PencilSquareIcon /> : <PlusCircleIcon />}>
                {editingTask ? 'שמור שינויים' : 'הוסף משימה'}
              </Button>
            </>
          }
        >
          <form className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-700">כותרת המשימה</label>
              <input type="text" name="title" id="title" value={newTaskData.title} onChange={handleInputChange} required
                     className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-700">תיאור</label>
              <textarea name="description" id="description" value={newTaskData.description} onChange={handleInputChange} rows={3}
                        className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="assignedToUserId" className="block text-sm font-medium text-slate-700">שייך ל</label>
                    <select name="assignedToUserId" id="assignedToUserId" value={newTaskData.assignedToUserId} onChange={handleInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                        <option value="">לא משויך</option>
                        {allUsers.map(user => (
                        <option key={user.id} value={user.id}>{user.name} ({user.role})</option>
                        ))}
                    </select>
                </div>
                 <div>
                    <label htmlFor="stageId" className="block text-sm font-medium text-slate-700">שייך לשלב</label>
                    <select name="stageId" id="stageId" value={newTaskData.stageId} onChange={handleInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            disabled={stages.length === 0}>
                        <option value="">ללא שיוך לשלב</option>
                        {stages.map(stage => (
                        <option key={stage.id} value={stage.id}>{stage.name}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="plannedStartDate" className="block text-sm font-medium text-slate-700">תאריך התחלה מתוכנן</label>
                    <input type="date" name="plannedStartDate" id="plannedStartDate" value={newTaskData.plannedStartDate} onChange={handleInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium text-slate-700">תאריך יעד (סיום)</label>
                    <input type="date" name="dueDate" id="dueDate" value={newTaskData.dueDate} onChange={handleInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="priority" className="block text-sm font-medium text-slate-700">עדיפות</label>
                    <select name="priority" id="priority" value={newTaskData.priority} onChange={handleInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                        {TASK_PRIORITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-slate-700">סטטוס</label>
                    <select name="status" id="status" value={newTaskData.status} onChange={handleInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                        {TASK_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                </div>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default TaskManagement;
