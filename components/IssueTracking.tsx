

import React, { useState, useMemo } from 'react';
import { Issue, User, Stage, SiteMedia, IssueStatus, IssuePriority, UserRole, Notification, NotificationType, Project } from '../types'; // Added Project
import { ISSUE_STATUS_OPTIONS, ISSUE_PRIORITY_OPTIONS } from '../constants';
import Button from './common/Button';
import Modal from './common/Modal';
import { PlusCircleIcon, PencilSquareIcon, TrashIcon, UserCircleIcon, CalendarDaysIcon, ExclamationTriangleIcon, ClipboardDocumentListIcon, CameraIcon, CheckCircleIcon } from './common/Icons';

interface IssueTrackingProps {
  issues: Issue[];
  onAddIssue: (issueData: Omit<Issue, 'id' | 'projectId' | 'reportedByUserId' | 'reportedAt' | 'updatedAt' | 'resolvedByUserId' | 'resolvedAt'>) => void;
  onUpdateIssue: (issueData: Issue) => void;
  onDeleteIssue: (issueId: string) => void;
  currentUser: User;
  currentProject: Project | null; // Changed from projectId to currentProject
  allUsers: User[];
  stages: Stage[];
  siteMedia: SiteMedia[];
  notifications: Notification[];
}

const IssueTracking: React.FC<IssueTrackingProps> = ({
  issues, onAddIssue, onUpdateIssue, onDeleteIssue, currentUser, currentProject, allUsers, stages, siteMedia, notifications
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null);
  
  const initialNewIssueState: Omit<Issue, 'id' | 'projectId' | 'reportedByUserId' | 'reportedAt' | 'updatedAt' | 'resolvedByUserId' | 'resolvedAt'> = {
    title: '',
    description: '',
    assignedToUserId: '',
    status: IssueStatus.OPEN,
    priority: IssuePriority.MEDIUM,
    stageId: '',
    locationDescription: '',
    relatedMediaIds: [],
    resolutionDetails: '',
    targetResolutionDate: '',
  };
  const [newIssueData, setNewIssueData] = useState(initialNewIssueState);

  const [filterStatus, setFilterStatus] = useState<IssueStatus | 'all'>('all');
  const [filterPriority, setFilterPriority] = useState<IssuePriority | 'all'>('all');
  const [filterAssignee, setFilterAssignee] = useState<string>('all');

  const handleOpenModal = (issue?: Issue) => {
    if (!currentProject) return;
    if (issue) {
      setEditingIssue(issue);
      setNewIssueData({
        title: issue.title,
        description: issue.description,
        assignedToUserId: issue.assignedToUserId || '',
        status: issue.status,
        priority: issue.priority,
        stageId: issue.stageId || '',
        locationDescription: issue.locationDescription || '',
        relatedMediaIds: issue.relatedMediaIds || [],
        resolutionDetails: issue.resolutionDetails || '',
        targetResolutionDate: issue.targetResolutionDate ? new Date(issue.targetResolutionDate).toISOString().split('T')[0] : '',
      });
    } else {
      setEditingIssue(null);
      setNewIssueData(initialNewIssueState);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingIssue(null);
    setNewIssueData(initialNewIssueState);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewIssueData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleMediaLinkChange = (mediaId: string) => {
    setNewIssueData(prev => {
      const relatedMediaIds = prev.relatedMediaIds ? [...prev.relatedMediaIds] : [];
      const index = relatedMediaIds.indexOf(mediaId);
      if (index > -1) {
        relatedMediaIds.splice(index, 1);
      } else {
        relatedMediaIds.push(mediaId);
      }
      return { ...prev, relatedMediaIds };
    });
  };

  const handleSubmitIssue = () => {
    if (!newIssueData.title || !newIssueData.description || !currentProject) {
        alert("כותרת ותיאור התקלה הם שדות חובה. יש לוודא שנבחר פרויקט.");
        return;
    }

    const payload = {
        ...newIssueData,
        targetResolutionDate: newIssueData.targetResolutionDate || undefined,
        stageId: newIssueData.stageId || undefined,
        assignedToUserId: newIssueData.assignedToUserId || undefined,
    };

    if (editingIssue) {
      onUpdateIssue({ ...editingIssue, ...payload });
    } else {
      onAddIssue(payload);
    }
    handleCloseModal();
  };

  const handleDelete = (issueId: string) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק תקלה זו?')) {
      onDeleteIssue(issueId);
    }
  };
  
  const getUserName = (userId?: string) => allUsers.find(u => u.id === userId)?.name || 'לא משויך';
  const getStageName = (stageId?: string) => stages.find(s => s.id === stageId)?.name || 'לא משויך לשלב';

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

  const getPriorityClass = (priority: IssuePriority) => {
    switch (priority) {
      case IssuePriority.CRITICAL: return 'bg-red-600 text-white';
      case IssuePriority.HIGH: return 'bg-red-200 text-red-800';
      case IssuePriority.MEDIUM: return 'bg-yellow-100 text-yellow-800';
      case IssuePriority.LOW: return 'bg-blue-100 text-blue-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusClass = (status: IssueStatus) => {
    switch (status) {
      case IssueStatus.OPEN: return 'bg-blue-100 text-blue-700';
      case IssueStatus.IN_PROGRESS: return 'bg-indigo-100 text-indigo-700';
      case IssueStatus.PENDING_VERIFICATION: return 'bg-purple-100 text-purple-700';
      case IssueStatus.RESOLVED: return 'bg-green-100 text-green-700';
      case IssueStatus.CLOSED: return 'bg-slate-200 text-slate-600';
      case IssueStatus.REJECTED: return 'bg-red-50 text-red-600 line-through';
      default: return 'bg-slate-100 text-slate-700';
    }
  };
  
  const isUserProjectManagerOrForeman = currentUser.role === UserRole.PROJECT_MANAGER || currentUser.role === UserRole.FOREMAN;

  const canEditIssue = (issue: Issue) => {
    return isUserProjectManagerOrForeman || 
           currentUser.id === issue.reportedByUserId ||
           currentUser.id === issue.assignedToUserId;
  };


  const filteredIssues = useMemo(() => {
    if (!currentProject) return [];
    return issues.filter(issue => {
        const statusMatch = filterStatus === 'all' || issue.status === filterStatus;
        const priorityMatch = filterPriority === 'all' || issue.priority === filterPriority;
        const assigneeMatch = filterAssignee === 'all' || 
                              (filterAssignee === 'currentUser' && issue.assignedToUserId === currentUser.id) ||
                              (filterAssignee === '' && !issue.assignedToUserId) || 
                              issue.assignedToUserId === filterAssignee;
        return statusMatch && priorityMatch && assigneeMatch && issue.projectId === currentProject.id;
    }).sort((a,b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime());
  }, [issues, filterStatus, filterPriority, filterAssignee, currentUser.id, currentProject]);

  const projectSiteMedia = useMemo(() => siteMedia.filter(sm => sm.projectId === currentProject?.id), [siteMedia, currentProject]);


  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h3 className="text-xl font-semibold text-slate-700">ניהול תקלות וקריאות שירות</h3>
        <div className="flex gap-2 flex-wrap">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as IssueStatus | 'all')} className="p-2 border border-slate-300 rounded-md text-sm">
                <option value="all">כל הסטטוסים</option>
                {ISSUE_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <select value={filterPriority} onChange={e => setFilterPriority(e.target.value as IssuePriority | 'all')} className="p-2 border border-slate-300 rounded-md text-sm">
                <option value="all">כל העדיפויות</option>
                {ISSUE_PRIORITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <select value={filterAssignee} onChange={e => setFilterAssignee(e.target.value)} className="p-2 border border-slate-300 rounded-md text-sm">
                <option value="all">כל המשויכים</option>
                <option value="currentUser">משויך אלי</option>
                {allUsers.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
                 <option value="">לא משויך</option>
            </select>
        </div>
        <Button onClick={() => handleOpenModal()} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
          פתח קריאה חדשה
        </Button>
      </div>

      {!currentProject ? (
        <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל תקלות.</p>
      ) :filteredIssues.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין תקלות להצגה לפי הסינון הנוכחי.</p>
      ) : (
        <div className="space-y-4">
          {filteredIssues.map(issue => {
            const assigneeUnreadCount = getUnreadAssigneeNotificationCount(issue.assignedToUserId);
            return (
            <div key={issue.id} className={`border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow ${getStatusClass(issue.status).split(' ')[0]}`}>
              <div className="flex justify-between items-start">
                <h4 className="text-lg font-semibold text-blue-700">{issue.title} (#{issue.id.substring(0,5)})</h4>
                <div className="flex space-x-1 space-x-reverse">
                  {canEditIssue(issue) && (
                    <Button size="sm" variant="ghost" onClick={() => handleOpenModal(issue)} aria-label="ערוך תקלה" icon={<PencilSquareIcon className="w-4 h-4" />}>
                      <></>
                    </Button>
                  )}
                  {isUserProjectManagerOrForeman &&
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(issue.id)} className="text-red-500 hover:text-red-700" aria-label="מחק תקלה" icon={<TrashIcon className="w-4 h-4" />}>
                      <></>
                    </Button>
                  }
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-1">{issue.description}</p>
              {issue.locationDescription && <p className="text-xs text-slate-500 mt-1">מיקום: {issue.locationDescription}</p>}
              
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm">
                <div><span className="font-medium">דווח ע"י:</span> {getUserName(issue.reportedByUserId)}</div>
                <div><span className="font-medium">בתאריך:</span> {new Date(issue.reportedAt).toLocaleDateString('he-IL')}</div>
                <div className="flex items-center">
                  <span className="font-medium">משויך ל:</span> 
                  <span className="mx-1">{getUserName(issue.assignedToUserId)}</span>
                  {assigneeUnreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {assigneeUnreadCount > 9 ? '9+' : assigneeUnreadCount}
                    </span>
                  )}
                </div>
                <div><span className="font-medium">שלב בפרויקט:</span> {getStageName(issue.stageId)}</div>
                <div><span className="font-medium">ת. יעד לפתרון:</span> {issue.targetResolutionDate ? new Date(issue.targetResolutionDate).toLocaleDateString('he-IL') : 'לא הוגדר'}</div>
                <div><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityClass(issue.priority)}`}>{issue.priority}</span></div>
                <div><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusClass(issue.status)}`}>{issue.status}</span></div>
              </div>

              {issue.relatedMediaIds && issue.relatedMediaIds.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-medium text-slate-500">מדיה קשורה:</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {issue.relatedMediaIds.map(mediaId => {
                      const media = projectSiteMedia.find(m => m.id === mediaId);
                      return media ? (
                        <a key={mediaId} href={media.fileUrl} target="_blank" rel="noopener noreferrer" className="text-xs bg-slate-100 p-1 rounded hover:bg-slate-200 flex items-center">
                          <CameraIcon className="w-3 h-3 mr-1" /> {media.fileName}
                        </a>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
              {issue.resolutionDetails && <p className="text-sm mt-2 bg-green-50 p-2 rounded"><span className="font-semibold">פרטי פתרון:</span> {issue.resolutionDetails}</p>}
              {issue.resolvedByUserId && issue.resolvedAt && (
                <p className="text-xs text-green-700 mt-1 flex items-center">
                    <CheckCircleIcon className="w-3 h-3 mr-1"/>
                    נפתרה ע"י: {getUserName(issue.resolvedByUserId)} בתאריך: {new Date(issue.resolvedAt).toLocaleDateString('he-IL')}
                </p>
              )}
               {issue.updatedAt && (
                  <p className="text-xs text-slate-400 mt-1">עדכון אחרון: {new Date(issue.updatedAt).toLocaleString('he-IL')}</p>
              )}
            </div>
          )})}
        </div>
      )}

      {isModalOpen && currentProject && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingIssue ? 'עריכת תקלה/קריאה' : 'פתיחת תקלה/קריאה חדשה'}
          footerContent={
            <>
              <Button variant="ghost" onClick={handleCloseModal}>ביטול</Button>
              <Button variant="primary" onClick={handleSubmitIssue} icon={editingIssue ? <PencilSquareIcon /> : <PlusCircleIcon />}>
                {editingIssue ? 'שמור שינויים' : 'צור קריאה'}
              </Button>
            </>
          }
        >
          <form className="space-y-4 text-sm">
            <div>
              <label htmlFor="issueTitle" className="block font-medium text-slate-700">כותרת</label>
              <input type="text" name="title" id="issueTitle" value={newIssueData.title} onChange={handleInputChange} required className="mt-1 block w-full p-2 border border-slate-300 rounded-md"/>
            </div>
            <div>
              <label htmlFor="issueDescription" className="block font-medium text-slate-700">תיאור מפורט</label>
              <textarea name="description" id="issueDescription" value={newIssueData.description} onChange={handleInputChange} rows={3} required className="mt-1 block w-full p-2 border border-slate-300 rounded-md"/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="assignedToUserId" className="block font-medium text-slate-700">שייך לטיפול</label>
                <select name="assignedToUserId" id="assignedToUserId" value={newIssueData.assignedToUserId} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-slate-300 rounded-md">
                  <option value="">לא משויך</option>
                  {allUsers.filter(u => u.role !== UserRole.CLIENT).map(user => <option key={user.id} value={user.id}>{user.name} ({user.role})</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="priority" className="block font-medium text-slate-700">עדיפות</label>
                <select name="priority" id="priority" value={newIssueData.priority} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-slate-300 rounded-md">
                  {ISSUE_PRIORITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="status" className="block font-medium text-slate-700">סטטוס</label>
                <select name="status" id="status" value={newIssueData.status} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-slate-300 rounded-md">
                  {ISSUE_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="stageId" className="block font-medium text-slate-700">שלב בפרויקט (אם רלוונטי)</label>
                <select name="stageId" id="stageId" value={newIssueData.stageId} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-slate-300 rounded-md" disabled={stages.length === 0}>
                  <option value="">ללא</option>
                  {stages.map(stage => <option key={stage.id} value={stage.id}>{stage.name}</option>)}
                </select>
              </div>
            </div>
             <div>
              <label htmlFor="locationDescription" className="block font-medium text-slate-700">תיאור מיקום התקלה</label>
              <input type="text" name="locationDescription" id="locationDescription" value={newIssueData.locationDescription} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-slate-300 rounded-md"/>
            </div>
            <div>
                <label htmlFor="targetResolutionDate" className="block font-medium text-slate-700">תאריך יעד לפתרון</label>
                <input type="date" name="targetResolutionDate" id="targetResolutionDate" value={newIssueData.targetResolutionDate} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-slate-300 rounded-md"/>
            </div>
            {projectSiteMedia.length > 0 && (
              <div>
                <label className="block font-medium text-slate-700">קשר מדיה קיימת</label>
                <div className="mt-1 max-h-32 overflow-y-auto space-y-1 border p-2 rounded-md">
                  {projectSiteMedia.map(media => (
                    <label key={media.id} className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer hover:bg-slate-50 p-1 rounded">
                      <input type="checkbox" 
                             value={media.id}
                             checked={newIssueData.relatedMediaIds?.includes(media.id) || false}
                             onChange={() => handleMediaLinkChange(media.id)}
                             className="form-checkbox h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                      />
                      <CameraIcon className="w-4 h-4 text-slate-500" />
                      <span className="text-xs text-slate-600">{media.fileName} ({new Date(media.uploadDate).toLocaleDateString('he-IL')})</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            
            <div>
                <label htmlFor="resolutionDetails" className="block font-medium text-slate-700">פרטי פתרון (אם רלוונטי)</label>
                <textarea name="resolutionDetails" id="resolutionDetails" value={newIssueData.resolutionDetails} onChange={handleInputChange} rows={2} className="mt-1 block w-full p-2 border border-slate-300 rounded-md"/>
            </div>
            
          </form>
        </Modal>
      )}
    </div>
  );
};

export default IssueTracking;