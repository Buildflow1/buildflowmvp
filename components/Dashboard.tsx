
import React, { useState, useMemo } from 'react';
import { 
    Project, User, Stage, Task, ChatThread, AttendanceRecord, ProjectDocument, UserRole, StageStatus, BudgetItem, Expense, 
    DocumentCategory, SiteMedia, ProjectReport, ReportType, Issue, CalendarEvent, DeliveryRequest, EventType, DeliveryStatus, 
    Notification, NotificationType, ActivityLogEntry, BuildingStandard, ComplianceChecklistItem, ChecklistItemStatus, ComplianceCheckSeverity
} from '../types';
import Button from './common/Button';
import Modal from './common/Modal';
import { 
    PencilSquareIcon, CheckCircleIcon, ArrowRightIcon, ListBulletIcon, ChatBubbleLeftRightIcon, DocumentTextIcon, ClockIcon, 
    BuildingIcon as OverviewIcon, BriefcaseIcon, CameraIcon, ArchiveBoxIcon, ExclamationTriangleIcon, CalendarIcon, TruckIcon, 
    MapIcon, ClipboardDocumentListIcon, PlusCircleIcon, UsersIcon, ClipboardDocumentCheckIcon,
    BookOpenIcon, ShieldCheckIcon, EyeIcon, MinusCircleIcon as NAIcon,
} from './common/Icons'; 
import StageCard from './StageCard';
import TaskManagement from './TaskManagement';
import ChatView from './ChatView';
import DocumentManagement from './DocumentManagement'; 
import AttendanceTracking from './AttendanceTracking';
import BudgetView from './BudgetView'; 
import SiteMediaGallery from './SiteMediaGallery'; 
import ReportsView from './ReportsView'; 
import IssueTracking from './IssueTracking'; 
import CalendarIntegrationView from './CalendarIntegrationView'; 
import DeliveryCoordinationView from './DeliveryCoordinationView'; 
import InteractiveSiteMapView from './InteractiveSiteMapView'; 
import ActivityLogView from './ActivityLogView'; 
import AddProjectView from './AddProjectView'; 
import BuildingStandardsPage from './BuildingStandardsPage'; 
import { STAGE_STATUS_OPTIONS, AUTHORIZED_ROLES_TO_MANAGE_COMPLIANCE, CHECKLIST_ITEM_STATUS_OPTIONS, COMPLIANCE_CHECK_SEVERITY_OPTIONS } from '../constants';


interface DashboardProps {
  currentProject: Project | null; 
  projects: Project[]; 
  onAddProject: (projectDetails: Omit<Project, 'id' | 'stages' | 'currentStageId'>) => string; 
  currentUser: User;
  onUpdateStageDetails: (stageId: string, details: Partial<Pick<Stage, 'status' | 'delayReason' | 'actualStartDate' | 'actualEndDate' | 'assignedUserIds'>>) => void;
  onMoveToNextStage: (newStageId: string) => void; 
  currentFocusedStageIndex: number;
  canUpdateStageDetails: boolean;
  canManageCompliance: boolean; 
  
  tasks: Task[];
  chatThreads: ChatThread[];
  attendanceRecords: AttendanceRecord[];
  projectDocuments: ProjectDocument[];
  budgetItems: BudgetItem[];
  expenses: Expense[];
  siteMediaItems: SiteMedia[];
  projectReports: ProjectReport[];
  issues: Issue[];
  calendarEvents: CalendarEvent[]; 
  deliveryRequests: DeliveryRequest[]; 
  notifications: Notification[]; 
  activityLog: ActivityLogEntry[];
  buildingStandards: BuildingStandard[]; 
  complianceChecklistItems: ComplianceChecklistItem[]; 

  onAddTask: (task: Omit<Task, 'id' | 'createdAt' | 'projectId'>) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddChatMessage: (threadId: string, messageText: string) => void;
  onMarkAttendance: (userId: string, type: 'checkIn' | 'checkOut') => void;
  onAddProjectDocument: (docData: Omit<ProjectDocument, 'id' | 'uploadDate' | 'projectId' | 'uploadedByUserId' | 'requiredSignatures' | 'status' >, file?: File) => void;
  onSignDocument: (documentId: string, userIdToSign: string) => void;
  onAddBudgetItem: (item: Omit<BudgetItem, 'id' | 'projectId'>) => void;
  onAddExpense: (item: Omit<Expense, 'id' | 'projectId'>) => void;
  onAddSiteMedia: (mediaData: Omit<SiteMedia, 'id' | 'projectId' | 'uploadedByUserId' | 'uploadDate' | 'fileUrl' | 'fileName' | 'mimeType'>, file: File) => void;
  onGenerateMockReport: (reportType: ReportType, title: string) => void;
  onAddIssue: (issueData: Omit<Issue, 'id' | 'projectId' | 'reportedByUserId' | 'reportedAt'>) => void;
  onUpdateIssue: (issueData: Issue) => void;
  onDeleteIssue: (issueId: string) => void;
  onAddCalendarEvent: (eventData: Omit<CalendarEvent, 'id' | 'projectId' | 'createdByUserId'>) => void; 
  onUpdateCalendarEvent: (eventData: CalendarEvent) => void; 
  onDeleteCalendarEvent: (eventId: string) => void; 
  onAddDeliveryRequest: (requestData: Omit<DeliveryRequest, 'id' | 'projectId' | 'createdByUseriD'>) => void; 
  onUpdateDeliveryRequest: (requestData: DeliveryRequest) => void; 
  onUpdateComplianceChecklistItem: (item: ComplianceChecklistItem) => void; 

  allUsers: User[];
}

type DashboardTab = 'overview' | 'tasks' | 'budget' | 'documents' | 'siteMedia' | 'reports' | 'issues' | 'chat' | 'attendance' | 'calendar' | 'deliveries' | 'siteMap' | 'activityLog' | 'addProject' | 'buildingStandards';


const Dashboard: React.FC<DashboardProps> = (props) => {
  const {
    currentProject, projects, onAddProject, currentUser, onUpdateStageDetails, onMoveToNextStage, currentFocusedStageIndex, canUpdateStageDetails, canManageCompliance,
    tasks, chatThreads, attendanceRecords, projectDocuments, budgetItems, expenses, siteMediaItems, projectReports, issues,
    calendarEvents, deliveryRequests, notifications, activityLog, buildingStandards, complianceChecklistItems,
    onAddTask, onUpdateTask, onDeleteTask, onAddChatMessage, onMarkAttendance, onAddProjectDocument, onSignDocument,
    onAddBudgetItem, onAddExpense, onAddSiteMedia, onGenerateMockReport, onAddIssue, onUpdateIssue, onDeleteIssue,
    onAddCalendarEvent, onUpdateCalendarEvent, onDeleteCalendarEvent, 
    onAddDeliveryRequest, onUpdateDeliveryRequest, onUpdateComplianceChecklistItem,
    allUsers
  } = props;

  const [isStageModalOpen, setIsStageModalOpen] = useState(false);
  const [editingStage, setEditingStage] = useState<Stage | null>(null);
  const [stageUpdateData, setStageUpdateData] = useState<{ 
    status: StageStatus; 
    delayReason: string; 
    actualStartDate: string; 
    actualEndDate: string;
    assignedUserIds: string[];
  }>({
    status: StageStatus.NOT_STARTED,
    delayReason: '',
    actualStartDate: '',
    actualEndDate: '',
    assignedUserIds: [],
  });
  const [checklistItemsForModal, setChecklistItemsForModal] = useState<ComplianceChecklistItem[]>([]);


  const [activeTab, setActiveTab] = useState<DashboardTab>(currentProject ? 'overview' : 'addProject');

  const stages = useMemo(() => currentProject?.stages || [], [currentProject]);
  const currentFocusedStage = useMemo(() => stages.find(s => s.id === currentProject?.currentStageId), [currentProject, stages]);

  const handleOpenStageModal = (stageToEdit?: Stage) => {
    const stage = stageToEdit || currentFocusedStage;
    if (stage) {
      setEditingStage(stage);
      setStageUpdateData({
        status: stage.status,
        delayReason: stage.delayReason || '',
        actualStartDate: stage.actualStartDate ? new Date(stage.actualStartDate).toISOString().split('T')[0] : '',
        actualEndDate: stage.actualEndDate ? new Date(stage.actualEndDate).toISOString().split('T')[0] : '',
        assignedUserIds: stage.assignedUserIds || [],
      });
      const items = complianceChecklistItems.filter(item => item.stageId === stage.id).sort((a,b) => a.order - b.order);
      setChecklistItemsForModal(items);
      setIsStageModalOpen(true);
    }
  };
  
  const handleConfirmUpdateStageDetails = () => {
    if (editingStage) {
      onUpdateStageDetails(editingStage.id, {
        status: stageUpdateData.status,
        delayReason: stageUpdateData.status === StageStatus.DELAYED ? stageUpdateData.delayReason : undefined,
        actualStartDate: stageUpdateData.actualStartDate || undefined,
        actualEndDate: stageUpdateData.actualEndDate || undefined,
        assignedUserIds: stageUpdateData.assignedUserIds,
      });
    }
    // App.tsx will handle error display for compliance. Modal closes regardless for now.
    setIsStageModalOpen(false);
    setEditingStage(null);
  };
  
  const handleStageModalInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setStageUpdateData(prev => ({ ...prev, [name]: value }));
  };

  const handleStageProfessionalAssignmentChange = (userId: string) => {
    setStageUpdateData(prev => {
        const newAssignedUserIds = prev.assignedUserIds.includes(userId)
            ? prev.assignedUserIds.filter(id => id !== userId)
            : [...prev.assignedUserIds, userId];
        return {...prev, assignedUserIds: newAssignedUserIds};
    });
  };

   const handleComplianceItemChangeInModal = (itemId: string, newStatus: ChecklistItemStatus, notes?: string) => {
    const itemToUpdate = checklistItemsForModal.find(item => item.id === itemId);
    if (itemToUpdate) {
      const updatedItemData: Partial<ComplianceChecklistItem> = { 
        status: newStatus,
        checkedByUserId: currentUser.id,
        checkedAt: new Date().toISOString()
      };
      if (notes !== undefined) {
        updatedItemData.notes = notes;
      }
      if (newStatus !== ChecklistItemStatus.FAIL) { // Clear severity if not failing
        updatedItemData.severity = undefined; 
      } else if (newStatus === ChecklistItemStatus.FAIL && !itemToUpdate.severity) { // Set default severity if failing and none set
        updatedItemData.severity = ComplianceCheckSeverity.IMPORTANT;
      }


      const fullUpdatedItem = { ...itemToUpdate, ...updatedItemData };
      
      // Update local state for modal responsiveness
      setChecklistItemsForModal(prevItems => prevItems.map(item => item.id === itemId ? fullUpdatedItem : item));
      // Call the main update function passed from App.tsx
      onUpdateComplianceChecklistItem(fullUpdatedItem);
    }
  };

  const handleComplianceItemSeverityChangeInModal = (itemId: string, newSeverity: ComplianceCheckSeverity) => {
    const itemToUpdate = checklistItemsForModal.find(item => item.id === itemId);
    if (itemToUpdate && itemToUpdate.status === ChecklistItemStatus.FAIL) {
        const fullUpdatedItem = { 
            ...itemToUpdate, 
            severity: newSeverity,
            checkedByUserId: currentUser.id, // re-affirm who is checking
            checkedAt: new Date().toISOString() // update timestamp of check
        };
        setChecklistItemsForModal(prevItems => prevItems.map(item => item.id === itemId ? fullUpdatedItem : item));
        onUpdateComplianceChecklistItem(fullUpdatedItem);
    }
  };


  const progressPercentage = useMemo(() => {
    if (!currentProject || stages.length === 0) return 0;
    const completedStagesCount = stages.filter(s => s.status === StageStatus.COMPLETED).length;
    return (completedStagesCount / stages.length) * 100;
  }, [stages, currentProject]);

  const handleProjectCreated = (newProjectDetails: Omit<Project, 'id' | 'stages' | 'currentStageId'>): string => {
      const newProjectId = onAddProject(newProjectDetails);
      if(newProjectId) {
          setActiveTab('overview'); 
      }
      return newProjectId;
  };

  const professionalRolesForStageAssignment: UserRole[] = [
    UserRole.PROJECT_MANAGER, UserRole.ARCHITECT, UserRole.ENGINEER, UserRole.FOREMAN,
    UserRole.CONTRACTOR, UserRole.ELECTRICIAN, UserRole.PLUMBER, UserRole.CONSTRUCTION_WORKER,
    UserRole.SAFETY_CONSULTANT, UserRole.SURVEYOR, UserRole.HEAVY_EQUIPMENT_OPERATOR, 
    UserRole.INFRASTRUCTURE_TECHNICIAN, UserRole.SAFETY_INSPECTOR, UserRole.REBAR_WORKER, 
    UserRole.CONCRETE_PUMP_OPERATOR, UserRole.QUALITY_CONTROL_TECHNICIAN, UserRole.FORMWORK_CARPENTER,
    UserRole.CRANE_OPERATOR, UserRole.CERTIFIED_WELDER, UserRole.BRICKLAYER_MASON, UserRole.PLASTERER,
    UserRole.WATERPROOFING_SPECIALIST, UserRole.THERMAL_INSULATION_INSTALLER, UserRole.SCAFFOLDING_INSTALLER,
    UserRole.HVAC_TECHNICIAN, UserRole.GAS_TECHNICIAN, UserRole.ELEVATOR_TECHNICIAN, UserRole.PAINTER,
    UserRole.TILER, UserRole.DOOR_WINDOW_INSTALLER, UserRole.CARPENTER, UserRole.LANDSCAPE_GARDENER,
    UserRole.IRRIGATION_SYSTEM_INSTALLER, UserRole.TESTING_ENGINEER, UserRole.ELECTRICAL_INSPECTOR,
    UserRole.MUNICIPAL_INSPECTOR, UserRole.ACCESSIBILITY_CONSULTANT,
  ];
  const assignableUsers = allUsers.filter(u => professionalRolesForStageAssignment.includes(u.role));


  const tabItems: { id: DashboardTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'סקירת פרויקט', icon: <OverviewIcon className="w-5 h-5" /> },
    { id: 'addProject', label: 'הוספת פרויקט', icon: <PlusCircleIcon className="w-5 h-5" /> },
    { id: 'buildingStandards', label: 'תקני בנייה ובדיקות', icon: <ClipboardDocumentCheckIcon className="w-5 h-5" /> },
    { id: 'tasks', label: 'משימות', icon: <ListBulletIcon className="w-5 h-5" /> },
    { id: 'issues', label: 'ניהול תקלות', icon: <ExclamationTriangleIcon className="w-5 h-5" /> },
    { id: 'siteMedia', label: 'תמונות מהשטח', icon: <CameraIcon className="w-5 h-5" /> },
    { id: 'documents', label: 'מסמכים', icon: <DocumentTextIcon className="w-5 h-5" /> },
    { id: 'reports', label: 'דוחות', icon: <ArchiveBoxIcon className="w-5 h-5" /> },
    { id: 'budget', label: 'תקציב והוצאות', icon: <BriefcaseIcon className="w-5 h-5" /> },
    { id: 'calendar', label: 'יומן ופגישות', icon: <CalendarIcon className="w-5 h-5" /> },
    { id: 'deliveries', label: 'תיאום משלוחים', icon: <TruckIcon className="w-5 h-5" /> },
    { id: 'activityLog', label: 'יומן פעילות', icon: <ClipboardDocumentListIcon className="w-5 h-5" /> },
    { id: 'siteMap', label: 'מפת אתר', icon: <MapIcon className="w-5 h-5" /> },
    { id: 'chat', label: 'צ\'אט', icon: <ChatBubbleLeftRightIcon className="w-5 h-5" /> },
    { id: 'attendance', label: 'מעקב נוכחות', icon: <ClockIcon className="w-5 h-5" /> },
  ];

  if (!currentProject && activeTab !== 'addProject' && projects.length > 0) {
    return (
        <div className="bg-white p-8 rounded-lg shadow-xl text-center">
            <OverviewIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">לא נבחר פרויקט</h2>
            <p className="text-slate-600 mb-6">
                עליך לבחור פרויקט קיים מהרשימה בכותרת, או לעבור ללשונית "הוספת פרויקט" כדי ליצור פרויקט חדש.
            </p>
            <Button onClick={() => setActiveTab('addProject')} variant="primary" size="lg" icon={<PlusCircleIcon />}>
                הוסף פרויקט חדש
            </Button>
        </div>
    );
  }
   if (projects.length === 0 && activeTab !== 'addProject') {
    return (
        <div className="bg-white p-8 rounded-lg shadow-xl text-center">
            <PlusCircleIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">ברוכים הבאים!</h2>
            <p className="text-slate-600 mb-6">
                נראה שעדיין אין פרויקטים במערכת. בואו ניצור את הפרויקט הראשון שלכם.
            </p>
             <Button onClick={() => setActiveTab('addProject')} variant="primary" size="lg" icon={<PlusCircleIcon />}>
                התחל ביצירת פרויקט
            </Button>
        </div>
    );
  }


  const renderTabContent = () => {
    if (activeTab === 'addProject') {
      return <AddProjectView onAddProject={handleProjectCreated} />;
    }

    if (!currentProject) { 
        return (
          <div className="text-center p-10">
            <p className="text-slate-500 text-lg">אנא בחר או צור פרויקט כדי להמשיך.</p>
            <Button onClick={() => setActiveTab('addProject')} variant="primary" className="mt-4">הוסף פרויקט</Button>
          </div>
        );
    }
    
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
              <h2 className="text-3xl font-semibold text-slate-800 mb-2">{currentProject.name}</h2>
              <p className="text-slate-600 mb-1">כתובת: {currentProject.address}</p>
              <p className="text-slate-600">תאריך התחלה: {new Date(currentProject.startDate).toLocaleDateString('he-IL')}</p>
              <p className="text-slate-600">סיום משוער: {new Date(currentProject.estimatedCompletionDate).toLocaleDateString('he-IL')}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                  <h3 className="text-2xl font-semibold text-blue-600">שלב בפוקוס: {currentFocusedStage?.name || 'לא ידוע'}</h3>
                  <p className="text-slate-500 mt-1">סטטוס: {currentFocusedStage?.status || ''}</p>
                  {currentFocusedStage?.status === StageStatus.DELAYED && currentFocusedStage.delayReason && (
                     <p className="text-sm text-red-500">סיבת עיכוב: {currentFocusedStage.delayReason}</p>
                  )}
                </div>
                {canUpdateStageDetails && (
                  <Button onClick={() => handleOpenStageModal()} variant="primary" className="mt-4 sm:mt-0" icon={<PencilSquareIcon className="w-5 h-5"/>}>
                    עדכן שלב ובדיקות תאימות
                  </Button>
                )}
                 {stages.every(s => s.status === StageStatus.COMPLETED) && (
                  <div className="mt-4 sm:mt-0 flex items-center text-green-600 font-semibold p-3 bg-green-50 rounded-md">
                      <CheckCircleIcon className="w-6 h-6 mr-2" />
                      הפרויקט הושלם!
                  </div>
                )}
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700">התקדמות הפרויקט (לפי שלבים שהושלמו)</span>
                  <span className="text-sm font-medium text-blue-700">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-4">
                  <div
                    className="bg-blue-600 h-4 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-slate-700 mb-4">כל שלבי הפרויקט:</h3>
              <div className="space-y-3">
                {stages.map((stage, index) => (
                  <StageCard 
                    key={stage.id}
                    stage={stage}
                    isCurrentFocused={stage.id === currentProject.currentStageId}
                    onEditStatus={canUpdateStageDetails ? () => handleOpenStageModal(stage) : undefined}
                    allUsers={allUsers}
                  />
                ))}
              </div>
            </div>
          </>
        );
      case 'tasks':
        return <TaskManagement 
                  tasks={tasks} 
                  onAddTask={onAddTask} 
                  onUpdateTask={onUpdateTask}
                  onDeleteTask={onDeleteTask}
                  currentUser={currentUser}
                  currentProject={currentProject}
                  allUsers={allUsers}
                  stages={stages}
                  notifications={notifications}
               />;
      case 'budget':
        return <BudgetView
                  budgetItems={budgetItems}
                  expenses={expenses}
                  onAddBudgetItem={onAddBudgetItem}
                  onAddExpense={onAddExpense}
                  allUsers={allUsers}
                  currentProject={currentProject}
                />;
      case 'documents':
        return <DocumentManagement 
                  documents={projectDocuments} 
                  currentUser={currentUser} 
                  onSignDocument={onSignDocument}
                  onAddDocument={onAddProjectDocument}
                  allUsers={allUsers}
                  currentProject={currentProject}
               />;
      case 'siteMedia':
        return <SiteMediaGallery
                  mediaItems={siteMediaItems}
                  onAddMedia={onAddSiteMedia}
                  currentUser={currentUser}
                  currentProject={currentProject}
                  allUsers={allUsers}
                />;
      case 'reports':
        return <ReportsView
                  reports={projectReports}
                  onGenerateReport={onGenerateMockReport}
                  currentProject={currentProject}
                  allUsers={allUsers}
                />;
      case 'issues':
        return <IssueTracking
                  issues={issues}
                  onAddIssue={onAddIssue}
                  onUpdateIssue={onUpdateIssue}
                  onDeleteIssue={onDeleteIssue}
                  currentUser={currentUser}
                  currentProject={currentProject}
                  allUsers={allUsers}
                  stages={stages}
                  siteMedia={siteMediaItems}
                  notifications={notifications}
                />;
      case 'chat':
        return <ChatView 
                  chatThreads={chatThreads} 
                  currentUser={currentUser} 
                  onAddChatMessage={onAddChatMessage}
                  allUsers={allUsers}
               />;
      case 'attendance':
        return <AttendanceTracking 
                  attendanceRecords={attendanceRecords} 
                  currentUser={currentUser} 
                  onMarkAttendance={onMarkAttendance}
                  allUsers={allUsers}
               />;
      case 'calendar':
        return <CalendarIntegrationView
                  events={calendarEvents}
                  onAddEvent={onAddCalendarEvent}
                  onUpdateEvent={onUpdateCalendarEvent}
                  onDeleteEvent={onDeleteCalendarEvent}
                  currentUser={currentUser}
                  allUsers={allUsers}
                  currentProject={currentProject}
                />;
      case 'deliveries':
        return <DeliveryCoordinationView
                  deliveryRequests={deliveryRequests}
                  onAddDeliveryRequest={onAddDeliveryRequest}
                  onUpdateDeliveryRequest={onUpdateDeliveryRequest}
                  currentUser={currentUser}
                  allUsers={allUsers}
                  currentProject={currentProject}
                />;
      case 'activityLog':
        return <ActivityLogView 
                  activityLog={activityLog}
                  allUsers={allUsers}
                  currentProject={currentProject}
                />;
      case 'siteMap':
        return <InteractiveSiteMapView />;
      case 'buildingStandards':
        return <BuildingStandardsPage
                    currentProject={currentProject}
                    currentUser={currentUser}
                    allUsers={allUsers}
                    buildingStandards={buildingStandards}
                    complianceChecklistItems={complianceChecklistItems} 
                    onUpdateComplianceChecklistItem={onUpdateComplianceChecklistItem}
                    canManageCompliance={canManageCompliance}
                />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 sm:px-0">
          <div className="sm:hidden">
            <label htmlFor="tabs" className="sr-only">בחר לשונית</label>
            <select
              id="tabs"
              name="tabs"
              className="block w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500 py-2 pl-3 pr-10 text-base"
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as DashboardTab)}
            >
              {tabItems.map((tab) => (
                <option key={tab.id} value={tab.id}>{tab.label}</option>
              ))}
            </select>
          </div>
          <div className="hidden sm:block">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-2 space-x-reverse px-2 overflow-x-auto" aria-label="Tabs">
                {tabItems.map((tab) => {
                  const isDisabled = !currentProject && !['addProject', 'activityLog'].includes(tab.id);
                  if (projects.length === 0 && !['addProject', 'activityLog'].includes(tab.id)) return null; 
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      } whitespace-nowrap py-3 px-3 border-b-2 font-medium text-sm flex items-center space-x-2 space-x-reverse ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                      aria-current={activeTab === tab.id ? 'page' : undefined}
                      disabled={isDisabled}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {renderTabContent()}
      </div>

      {canUpdateStageDetails && editingStage && currentProject && (
        <Modal
          isOpen={isStageModalOpen}
          onClose={() => setIsStageModalOpen(false)}
          title={`עדכון שלב: ${editingStage.name}`}
          footerContent={
            <>
              <Button variant="ghost" onClick={() => setIsStageModalOpen(false)}>ביטול</Button>
              <Button 
                variant="primary" 
                onClick={handleConfirmUpdateStageDetails}
                icon={<PencilSquareIcon className="w-5 h-5"/>}
              >
                שמור שינויים בשלב
              </Button>
            </>
          }
        >
          <div className="space-y-4 text-sm max-h-[70vh] overflow-y-auto pr-2">
            {/* Stage details form */}
            <h4 className="text-md font-semibold text-slate-700 border-b pb-2 mb-3">פרטי שלב</h4>
            <div>
              <label htmlFor="status" className="block font-medium text-slate-700">סטטוס שלב</label>
              <select
                id="status"
                name="status"
                value={stageUpdateData.status}
                onChange={handleStageModalInputChange}
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              >
                {STAGE_STATUS_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            {stageUpdateData.status === StageStatus.DELAYED && (
              <div>
                <label htmlFor="delayReason" className="block font-medium text-slate-700">סיבת עיכוב</label>
                <textarea
                  id="delayReason"
                  name="delayReason"
                  value={stageUpdateData.delayReason}
                  onChange={handleStageModalInputChange}
                  rows={2}
                  className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="actualStartDate" className="block font-medium text-slate-700">תאריך התחלה בפועל</label>
                    <input type="date" name="actualStartDate" id="actualStartDate" value={stageUpdateData.actualStartDate} onChange={handleStageModalInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="actualEndDate" className="block font-medium text-slate-700">תאריך סיום בפועל</label>
                    <input type="date" name="actualEndDate" id="actualEndDate" value={stageUpdateData.actualEndDate} onChange={handleStageModalInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>
            </div>
            <div>
                <h5 className="block font-medium text-slate-700 mb-1">שייך בעלי מקצוע לשלב זה:</h5>
                <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-md p-2 space-y-1">
                    {assignableUsers.map(user => (
                        <label key={user.id} className="flex items-center space-x-2 rtl:space-x-reverse p-1 hover:bg-slate-50 rounded cursor-pointer">
                            <input 
                                type="checkbox"
                                checked={stageUpdateData.assignedUserIds.includes(user.id)}
                                onChange={() => handleStageProfessionalAssignmentChange(user.id)}
                                className="form-checkbox h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                            />
                            <img src={user.profilePictureUrl || `https://ui-avatars.com/api/?name=${user.name.replace(' ','+')}&background=random`} alt={user.name} className="w-6 h-6 rounded-full object-cover" />
                            <span>{user.name} ({user.role})</span>
                        </label>
                    ))}
                </div>
            </div>
            <p className="text-xs text-slate-500">תכנון: {new Date(editingStage.plannedStartDate).toLocaleDateString('he-IL')} - {new Date(editingStage.plannedEndDate).toLocaleDateString('he-IL')}</p>
            
            {/* Compliance Checklist Section */}
            <div className="mt-4 pt-4 border-t">
              <h4 className="text-md font-semibold text-slate-700 mb-3">בדיקת עמידה בתקנים ישראליים לשלב זה</h4>
              {checklistItemsForModal.length === 0 ? (
                <p className="text-slate-500">אין בדיקות תאימות מוגדרות לשלב זה.</p>
              ) : (
                <div className="space-y-3">
                  {checklistItemsForModal.map(item => {
                    const standard = buildingStandards.find(bs => bs.id === item.standardId);
                    const standardDisplay = standard ? `${standard.name} (${standard.reference || 'כללי'})` : item.customStandardName || 'בדיקה מותאמת';
                    return (
                      <div key={item.id} className={`p-2.5 border rounded-md ${item.status === ChecklistItemStatus.FAIL ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200'}`}>
                        <p className="font-medium text-slate-800">{item.title}</p>
                        {standardDisplay && item.title !== standardDisplay && <p className="text-xs text-blue-600">{standardDisplay}</p>}
                        {item.description && <p className="text-xs text-slate-500">{item.description}</p>}
                        
                        {canManageCompliance ? (
                          <div className="mt-2 space-y-2">
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                <span className="text-xs font-medium">סטטוס:</span>
                                {CHECKLIST_ITEM_STATUS_OPTIONS.map(opt => (
                                   <label key={opt.value} className="flex items-center space-x-1 rtl:space-x-reverse cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name={`compliance_status_${item.id}`} 
                                            value={opt.value}
                                            checked={item.status === opt.value}
                                            onChange={() => handleComplianceItemChangeInModal(item.id, opt.value as ChecklistItemStatus, item.notes)}
                                            className="form-radio h-3.5 w-3.5 text-blue-600"
                                        />
                                        <span className="text-xs">{opt.label}</span>
                                   </label>
                                ))}
                            </div>
                            {item.status === ChecklistItemStatus.FAIL && (
                                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                    <span className="text-xs font-medium">חומרה:</span>
                                    <select 
                                        value={item.severity || ComplianceCheckSeverity.IMPORTANT} 
                                        onChange={(e) => handleComplianceItemSeverityChangeInModal(item.id, e.target.value as ComplianceCheckSeverity)}
                                        className="p-1 border border-slate-300 rounded-md text-xs"
                                    >
                                        {COMPLIANCE_CHECK_SEVERITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                    </select>
                                 </div>
                            )}
                            <textarea 
                                defaultValue={item.notes || ''}
                                onBlur={(e) => handleComplianceItemChangeInModal(item.id, item.status, e.target.value)}
                                placeholder="הערות לבדיקה..."
                                rows={1}
                                className="w-full p-1.5 border border-slate-300 rounded-md text-xs"
                            />
                          </div>
                        ) : (
                           <div className="mt-2 flex items-center space-x-1 rtl:space-x-reverse">
                               {item.status === ChecklistItemStatus.PASS && <CheckCircleIcon className="w-4 h-4 text-green-500"/>}
                               {item.status === ChecklistItemStatus.FAIL && <ExclamationTriangleIcon className="w-4 h-4 text-red-500"/>}
                               {item.status === ChecklistItemStatus.PENDING && <ClockIcon className="w-4 h-4 text-yellow-500"/>}
                               {item.status === ChecklistItemStatus.NOT_APPLICABLE && <NAIcon className="w-4 h-4 text-slate-400"/>}
                               <span className="text-xs">{item.status}</span>
                               {item.notes && <span className="text-xs text-slate-500 italic">- {item.notes}</span>}
                           </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Dashboard;

