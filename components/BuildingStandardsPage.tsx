
import React, { useState, useMemo } from 'react';
import { Project, User, BuildingStandard, ComplianceChecklistItem, ChecklistItemStatus, StandardCategory, ComplianceCheckSeverity, UserRole } from '../types';
import Button from './common/Button';
import Modal from './common/Modal';
import { BookOpenIcon, ShieldCheckIcon, ArchiveBoxIcon, PlusCircleIcon, PencilSquareIcon, LinkIcon, SearchIcon, FilterIcon, CameraIcon, CheckCircleIcon as PassIcon, XCircleIcon as FailIcon, MinusCircleIcon as NAIcon, ClockIcon as PendingIcon, ExclamationTriangleIcon } from './common/Icons';
import { STANDARD_CATEGORIES_OPTIONS, CHECKLIST_ITEM_STATUS_OPTIONS, COMPLIANCE_CHECK_SEVERITY_OPTIONS, AUTHORIZED_ROLES_TO_MANAGE_COMPLIANCE } from '../constants';

// --- Sub-Component: StandardCard ---
interface StandardCardProps {
  standard: BuildingStandard;
  onViewDetails: (standard: BuildingStandard) => void;
}
const StandardCard: React.FC<StandardCardProps> = ({ standard, onViewDetails }) => (
  <div className="bg-white p-4 rounded-lg shadow border border-slate-200 hover:shadow-md transition-shadow">
    <h4 className="text-md font-semibold text-blue-600">{standard.name}</h4>
    <p className="text-sm text-slate-500">{standard.category} {standard.reference && `(${standard.reference})`}</p>
    <p className="text-xs text-slate-600 mt-1 truncate">{standard.description}</p>
    <Button variant="ghost" size="sm" onClick={() => onViewDetails(standard)} className="mt-2 text-xs">
      פרטים נוספים
    </Button>
  </div>
);

// --- Sub-Component: ChecklistItemCard ---
interface ChecklistItemCardProps {
  item: ComplianceChecklistItem;
  standard?: BuildingStandard;
  onUpdate: (updatedItem: ComplianceChecklistItem) => void;
  currentUser: User;
  allUsers: User[];
  canManage: boolean;
}
const ChecklistItemCard: React.FC<ChecklistItemCardProps> = ({ item, standard, onUpdate, currentUser, allUsers, canManage }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<ComplianceChecklistItem>>({});

  const handleStartEdit = () => {
    setEditData({
      status: item.status,
      notes: item.notes || '',
      severity: item.severity || ComplianceCheckSeverity.IMPORTANT,
      correctiveActionPlan: item.correctiveActionPlan || '',
    });
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    onUpdate({ ...item, ...editData, checkedByUserId: currentUser.id, checkedAt: new Date().toISOString() });
    setIsEditing(false);
  };
  
  const getStatusIconAndColor = (status: ChecklistItemStatus) => {
    switch (status) {
      case ChecklistItemStatus.PASS: return { icon: <PassIcon className="w-5 h-5 text-green-500"/>, color: "text-green-600" };
      case ChecklistItemStatus.FAIL: return { icon: <FailIcon className="w-5 h-5 text-red-500"/>, color: "text-red-600" };
      case ChecklistItemStatus.NOT_APPLICABLE: return { icon: <NAIcon className="w-5 h-5 text-slate-400"/>, color: "text-slate-500" };
      case ChecklistItemStatus.PENDING:
      default: return { icon: <PendingIcon className="w-5 h-5 text-yellow-500"/>, color: "text-yellow-600" };
    }
  };
  const {icon: statusIcon, color: statusColor} = getStatusIconAndColor(item.status);

  return (
    <div className={`p-3 border rounded-md shadow-sm ${item.status === ChecklistItemStatus.FAIL ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="font-medium text-slate-800">{item.title}</p>
          {item.description && <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>}
          {standard && <p className="text-xs text-blue-500">תקן: {standard.name} ({standard.reference})</p>}
          {item.customStandardName && <p className="text-xs text-blue-500">בדיקה מותאמת: {item.customStandardName}</p>}
        </div>
        {canManage && !isEditing && (
          <Button variant="ghost" size="sm" onClick={handleStartEdit} icon={<PencilSquareIcon className="w-4 h-4"/>} >
            <></>
          </Button>
        )}
      </div>
      <div className="mt-2 flex items-center space-x-2 space-x-reverse text-sm">
        {statusIcon}
        <span className={statusColor}>{item.status}</span>
        {item.status === ChecklistItemStatus.FAIL && item.severity && (
          <span className={`px-1.5 py-0.5 text-xs rounded-full ${
            item.severity === ComplianceCheckSeverity.CRITICAL ? 'bg-red-500 text-white' : 
            item.severity === ComplianceCheckSeverity.IMPORTANT ? 'bg-orange-400 text-white' : 'bg-yellow-400 text-black'
          }`}>{item.severity}</span>
        )}
      </div>
      {item.notes && !isEditing && <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-1 rounded">הערות: {item.notes}</p>}
      {item.correctiveActionPlan && !isEditing && <p className="text-xs text-indigo-600 mt-1 bg-indigo-50 p-1 rounded">פעולה מתקנת: {item.correctiveActionPlan}</p>}
      {item.checkedByUserId && item.checkedAt && !isEditing && (
        <p className="text-xs text-slate-400 mt-1">נבדק ע"י: {allUsers.find(u=>u.id === item.checkedByUserId)?.name || 'לא ידוע'} ב-{new Date(item.checkedAt).toLocaleDateString('he-IL')}</p>
      )}

      {isEditing && canManage && (
        <div className="mt-3 space-y-2 border-t pt-2">
          <select value={editData.status} onChange={e => setEditData(d => ({...d, status: e.target.value as ChecklistItemStatus}))} className="w-full p-1.5 border rounded-md text-sm">
            {CHECKLIST_ITEM_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
          {editData.status === ChecklistItemStatus.FAIL && (
            <select value={editData.severity} onChange={e => setEditData(d => ({...d, severity: e.target.value as ComplianceCheckSeverity}))} className="w-full p-1.5 border rounded-md text-sm">
              {COMPLIANCE_CHECK_SEVERITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          )}
          <textarea value={editData.notes} onChange={e => setEditData(d => ({...d, notes: e.target.value}))} placeholder="הערות..." rows={2} className="w-full p-1.5 border rounded-md text-sm"/>
          {editData.status === ChecklistItemStatus.FAIL && (
            <textarea value={editData.correctiveActionPlan} onChange={e => setEditData(d => ({...d, correctiveActionPlan: e.target.value}))} placeholder="תוכנית פעולה מתקנת..." rows={2} className="w-full p-1.5 border rounded-md text-sm"/>
          )}
          {/* TODO: Evidence photo upload */}
          <div className="flex justify-end space-x-2 space-x-reverse">
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>ביטול</Button>
            <Button variant="primary" size="sm" onClick={handleSaveEdit}>שמור</Button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main BuildingStandardsPage Component ---
interface BuildingStandardsPageProps {
  currentProject: Project | null;
  currentUser: User;
  allUsers: User[];
  buildingStandards: BuildingStandard[];
  complianceChecklistItems: ComplianceChecklistItem[];
  onUpdateComplianceChecklistItem: (item: ComplianceChecklistItem) => void;
  canManageCompliance: boolean;
}

type SubTab = 'library' | 'checks' | 'reports';

const BuildingStandardsPage: React.FC<BuildingStandardsPageProps> = ({
  currentProject, currentUser, allUsers, buildingStandards, complianceChecklistItems, onUpdateComplianceChecklistItem, canManageCompliance
}) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('checks');
  const [viewingStandard, setViewingStandard] = useState<BuildingStandard | null>(null);
  
  // Library state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<StandardCategory | 'all'>('all');

  const filteredStandards = useMemo(() => {
    return buildingStandards.filter(std => 
      (filterCategory === 'all' || std.category === filterCategory) &&
      (std.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
       (std.reference || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
       std.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [buildingStandards, searchTerm, filterCategory]);

  const checklistItemsByStage = useMemo(() => {
    if (!currentProject) return {};
    return complianceChecklistItems.reduce((acc, item) => {
      const stage = currentProject.stages.find(s => s.id === item.stageId);
      if (stage) {
        if (!acc[item.stageId]) {
          acc[item.stageId] = { stageName: stage.name, items: [] };
        }
        acc[item.stageId].items.push(item);
      }
      return acc;
    }, {} as Record<string, { stageName: string; items: ComplianceChecklistItem[] }>);
  }, [complianceChecklistItems, currentProject]);


  const subTabItems: { id: SubTab; label: string; icon: React.ReactNode }[] = [
    { id: 'checks', label: 'בדיקות תאימות', icon: <ShieldCheckIcon className="w-4 h-4" /> },
    { id: 'library', label: 'מאגר תקנים', icon: <BookOpenIcon className="w-4 h-4" /> },
    { id: 'reports', label: 'דוחות', icon: <ArchiveBoxIcon className="w-4 h-4" /> },
  ];
  
  if (!currentProject) {
      return <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לגשת למודול תקני בנייה.</p>;
  }

  return (
    <div className="space-y-6">
      {/* Sub-tab navigation */}
      <div className="bg-slate-100 p-2 rounded-md flex space-x-1 space-x-reverse">
        {subTabItems.map(tab => (
          <Button
            key={tab.id}
            variant={activeSubTab === tab.id ? 'primary' : 'ghost'}
            onClick={() => setActiveSubTab(tab.id)}
            className="flex-grow sm:flex-none"
            icon={tab.icon}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Content based on active sub-tab */}
      {activeSubTab === 'library' && (
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-slate-700 mb-3">מאגר תקני בנייה</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <input 
              type="text" 
              placeholder="חפש תקן..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              className="p-2 border rounded-md md:col-span-2"
            />
            <select 
              value={filterCategory} 
              onChange={e => setFilterCategory(e.target.value as StandardCategory | 'all')}
              className="p-2 border rounded-md"
            >
              <option value="all">כל הקטגוריות</option>
              {STANDARD_CATEGORIES_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
          {filteredStandards.length === 0 ? (
            <p className="text-slate-500">לא נמצאו תקנים התואמים את החיפוש.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStandards.map(std => <StandardCard key={std.id} standard={std} onViewDetails={setViewingStandard} />)}
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'checks' && (
         <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-700">בדיקות תאימות לתקנים לפי שלבי הפרויקט</h3>
            {!canManageCompliance && <p className="text-sm text-orange-600 bg-orange-50 p-2 rounded-md flex items-center"><ExclamationTriangleIcon className="w-4 h-4 mr-2"/>לתשומת לבך: הרשאות הצפייה שלך הן לקריאה בלבד.</p>}
            {Object.entries(checklistItemsByStage).length === 0 && <p className="text-slate-500">אין רשימות בדיקה מוגדרות לשלבי פרויקט זה.</p>}
            {currentProject.stages.map(stage => {
                const stageChecklistData = checklistItemsByStage[stage.id];
                if (!stageChecklistData || stageChecklistData.items.length === 0) return null;
                
                const sortedItems = [...stageChecklistData.items].sort((a,b) => a.order - b.order);

                return (
                    <div key={stage.id} className="bg-white p-4 rounded-lg shadow">
                        <h4 className="text-md font-semibold text-blue-700 border-b pb-2 mb-3">{stage.name}</h4>
                        <div className="space-y-3">
                            {sortedItems.map(item => (
                                <ChecklistItemCard 
                                    key={item.id} 
                                    item={item} 
                                    standard={buildingStandards.find(bs => bs.id === item.standardId)}
                                    onUpdate={onUpdateComplianceChecklistItem}
                                    currentUser={currentUser}
                                    allUsers={allUsers}
                                    canManage={canManageCompliance}
                                />
                            ))}
                        </div>
                    </div>
                )
            })}
         </div>
      )}

      {activeSubTab === 'reports' && (
        <div className="bg-white p-6 rounded-lg shadow text-center">
            <ArchiveBoxIcon className="w-12 h-12 text-slate-400 mx-auto mb-3"/>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">דוחות תקינות</h3>
          <p className="text-slate-500 text-sm">תכונה זו בפיתוח ותאפשר הפקת דוחות סיכום על עמידה בתקנים.</p>
        </div>
      )}

      {viewingStandard && (
        <Modal isOpen={!!viewingStandard} onClose={() => setViewingStandard(null)} title={viewingStandard.name}>
          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>קטגוריה:</strong> {viewingStandard.category}</p>
            {viewingStandard.reference && <p><strong>סימוכין:</strong> {viewingStandard.reference}</p>}
            <p><strong>תיאור:</strong> {viewingStandard.description}</p>
            {viewingStandard.version && <p><strong>מהדורה:</strong> {viewingStandard.version}</p>}
            {viewingStandard.lastReviewed && <p><strong>נסקר לאחרונה:</strong> {new Date(viewingStandard.lastReviewed).toLocaleDateString('he-IL')}</p>}
            {viewingStandard.linkToSource && viewingStandard.linkToSource !== '#' && (
              <p>
                <strong>קישור למקור:</strong> 
                <a href={viewingStandard.linkToSource} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline ml-1">
                   פתח מקור <LinkIcon className="w-3 h-3 inline-block" />
                </a>
              </p>
            )}
             {viewingStandard.linkToSource === '#' && (
              <p className="text-xs text-slate-400">(קישור למקור לדוגמה בלבד)</p>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default BuildingStandardsPage;
