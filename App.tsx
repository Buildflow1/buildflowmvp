
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { 
  User, Project, UserRole, Stage, Task, ChatThread, ChatMessage, AttendanceRecord, ProjectDocument, /*Signature,*/ StageStatus, DocumentCategory, BudgetItem, Expense,
  SiteMedia, ProjectReport, ReportType, Issue, IssueStatus, IssuePriority,
  CalendarEvent, EventType, DeliveryRequest, DeliveryStatus, Notification, NotificationType, RelatedItemType,
  ActivityLogEntry, ActivityActionType,
  BuildingStandard, ComplianceChecklistItem, ChecklistItemStatus, StageComplianceStatus, ComplianceCheckSeverity,
  SignatureStatus, 
  Signature,
  TaskStatus // Added TaskStatus import
} from './types';
import { 
  MOCK_PROJECT, MOCK_USERS, AUTHORIZED_ROLES_TO_UPDATE_STAGE, AUTHORIZED_ROLES_TO_MANAGE_COMPLIANCE, CONSTRUCTION_STAGES,
  MOCK_TASKS, MOCK_CHAT_THREADS, MOCK_ATTENDANCE_RECORDS, MOCK_PROJECT_DOCUMENTS,
  MOCK_BUDGET_ITEMS, MOCK_EXPENSES, MOCK_SITE_MEDIA, MOCK_PROJECT_REPORTS, MOCK_ISSUES,
  MOCK_CALENDAR_EVENTS, MOCK_DELIVERY_REQUESTS,
  MOCK_BUILDING_STANDARDS, MOCK_COMPLIANCE_CHECKLIST_ITEMS,
  TASK_STATUS_OPTIONS // Assuming TASK_STATUS_OPTIONS is needed here or remove if not
} from './constants';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import UserProfileModal from './components/UserProfileModal';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([MOCK_PROJECT]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(MOCK_PROJECT.id);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [allTasks, setAllTasks] = useState<Task[]>(MOCK_TASKS);
  const [allChatThreads, setAllChatThreads] = useState<ChatThread[]>(MOCK_CHAT_THREADS);
  const [allAttendanceRecords, setAllAttendanceRecords] = useState<AttendanceRecord[]>(MOCK_ATTENDANCE_RECORDS);
  const [allProjectDocuments, setAllProjectDocuments] = useState<ProjectDocument[]>(MOCK_PROJECT_DOCUMENTS);
  const [allBudgetItems, setAllBudgetItems] = useState<BudgetItem[]>(MOCK_BUDGET_ITEMS);
  const [allExpenses, setAllExpenses] = useState<Expense[]>(MOCK_EXPENSES);
  const [allSiteMediaItems, setAllSiteMediaItems] = useState<SiteMedia[]>(MOCK_SITE_MEDIA);
  const [allProjectReports, setAllProjectReports] = useState<ProjectReport[]>(MOCK_PROJECT_REPORTS);
  const [allIssues, setAllIssues] = useState<Issue[]>(MOCK_ISSUES);
  const [allCalendarEvents, setAllCalendarEvents] = useState<CalendarEvent[]>(MOCK_CALENDAR_EVENTS);
  const [allDeliveryRequests, setAllDeliveryRequests] = useState<DeliveryRequest[]>(MOCK_DELIVERY_REQUESTS);
  
  // Building Standards State
  const [allBuildingStandards, setAllBuildingStandards] = useState<BuildingStandard[]>(MOCK_BUILDING_STANDARDS);
  const [allComplianceChecklistItems, setAllComplianceChecklistItems] = useState<ComplianceChecklistItem[]>(MOCK_COMPLIANCE_CHECKLIST_ITEMS);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([]);
  const [isUserProfileModalOpen, setIsUserProfileModalOpen] = useState<boolean>(false);

  const currentProject = useMemo(() => projects.find(p => p.id === currentProjectId) || null, [projects, currentProjectId]);

  const tasks = useMemo(() => allTasks.filter(t => t.projectId === currentProjectId), [allTasks, currentProjectId]);
  const chatThreads = useMemo(() => allChatThreads.filter(ct => ct.projectInvolved === currentProjectId && (currentUser && (ct.isGroupChat || ct.participantIds.includes(currentUser.id)))), [allChatThreads, currentProjectId, currentUser]);
  const attendanceRecords = useMemo(() => allAttendanceRecords, [allAttendanceRecords]);
  const projectDocuments = useMemo(() => allProjectDocuments.filter(doc => doc.projectId === currentProjectId), [allProjectDocuments, currentProjectId]);
  const budgetItems = useMemo(() => allBudgetItems.filter(bi => bi.projectId === currentProjectId), [allBudgetItems, currentProjectId]);
  const expenses = useMemo(() => allExpenses.filter(ex => ex.projectId === currentProjectId), [allExpenses, currentProjectId]);
  const siteMediaItems = useMemo(() => allSiteMediaItems.filter(sm => sm.projectId === currentProjectId), [allSiteMediaItems, currentProjectId]);
  const projectReports = useMemo(() => allProjectReports.filter(pr => pr.projectId === currentProjectId), [allProjectReports, currentProjectId]);
  const issues = useMemo(() => allIssues.filter(i => i.projectId === currentProjectId), [allIssues, currentProjectId]);
  const calendarEvents = useMemo(() => allCalendarEvents.filter(ce => ce.projectId === currentProjectId), [allCalendarEvents, currentProjectId]);
  const deliveryRequests = useMemo(() => allDeliveryRequests.filter(dr => dr.projectId === currentProjectId), [allDeliveryRequests, currentProjectId]);
  const complianceChecklistItems = useMemo(() => {
    if (!currentProject) return [];
    // Return all checklist items, they will be filtered by stageId in the Dashboard/Modal
    return allComplianceChecklistItems;
  }, [allComplianceChecklistItems, currentProject]);


  const addActivityLogEntry = useCallback((entryData: Omit<ActivityLogEntry, 'id' | 'timestamp'>) => {
    const newEntry: ActivityLogEntry = {
      ...entryData,
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      timestamp: new Date().toISOString(),
    };
    setActivityLog(prev => [newEntry, ...prev].sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
  }, []);

  const addNotification = useCallback((notificationData: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => {
    if (!currentUser) return; 
    const newNotification: Notification = {
      ...notificationData,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setNotifications(prev => [newNotification, ...prev].sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
  }, [currentUser]);

  const handleLogin = useCallback((user: User) => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setCurrentUser(user);
      if (projects.length === 0) { 
        setCurrentProjectId(null); 
      } else if (!currentProjectId && projects.length > 0) { 
        setCurrentProjectId(projects[0].id); 
      } else if (currentProjectId && !projects.find(p => p.id === currentProjectId)) { 
         setCurrentProjectId(projects.length > 0 ? projects[0].id : null);
      }
      
      setNotifications([]); 
      setActivityLog([]); 

      if (user) {
        addActivityLogEntry({
          userId: user.id,
          userName: user.name,
          userRole: user.role,
          actionType: ActivityActionType.USER_LOGIN,
          description: `${user.name} (${user.role}) התחבר/ה למערכת.`,
          projectId: currentProjectId || 'N/A', 
        });
      }
      setIsLoading(false);
    }, 500);
  }, [addActivityLogEntry, projects, currentProjectId]);


  const handleLogout = useCallback(() => {
    if (currentUser && currentProject) {
      addActivityLogEntry({
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: currentUser.role,
        actionType: ActivityActionType.USER_LOGOUT,
        description: `${currentUser.name} (${currentUser.role}) התנתק/ה מהמערכת מפרויקט ${currentProject.name}.`,
        projectId: currentProject.id,
      });
    }
    setCurrentUser(null);
    setCurrentProjectId(null);
    setNotifications([]);
  }, [currentUser, currentProject, addActivityLogEntry]);

  const addProject = useCallback((projectDetails: Omit<Project, 'id' | 'stages' | 'currentStageId'>): string => {
    if (!currentUser) return '';
    setIsLoading(true);
    const newProjectId = `proj${Date.now()}`;
    const newStages: Stage[] = CONSTRUCTION_STAGES.map((stageTemplate, index) => ({
        ...JSON.parse(JSON.stringify(stageTemplate)), 
        id: stageTemplate.id, 
        status: index === 0 ? StageStatus.IN_PROGRESS : StageStatus.NOT_STARTED, 
        actualStartDate: index === 0 ? projectDetails.startDate : undefined, 
        actualEndDate: undefined,
        delayReason: undefined,
        assignedUserIds: stageTemplate.assignedUserIds || [], 
        complianceStatus: 'NotChecked', 
        complianceSummary: 'לא נבדק',
    }));

    const newProject: Project = {
      ...projectDetails,
      id: newProjectId,
      stages: newStages,
      currentStageId: newStages[0].id,
    };
    setProjects(prev => [...prev, newProject]);
    setCurrentProjectId(newProjectId); 
    addActivityLogEntry({
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      actionType: ActivityActionType.PROJECT_CREATED,
      description: `${currentUser.name} (${currentUser.role}) יצר/ה פרויקט חדש: "${newProject.name}".`,
      projectId: newProject.id,
    });
    setIsLoading(false);
    return newProjectId;
  }, [currentUser, addActivityLogEntry]);

  const switchProject = useCallback((projectIdToSwitchTo: string) => {
    if (!currentUser) return;
    const projectToSwitch = projects.find(p => p.id === projectIdToSwitchTo);
    if (projectToSwitch) {
      const oldProjectName = currentProject?.name || "לא נבחר פרויקט";
      setCurrentProjectId(projectIdToSwitchTo);
      addActivityLogEntry({
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: currentUser.role,
        actionType: ActivityActionType.PROJECT_LOADED,
        description: `${currentUser.name} (${currentUser.role}) עבר/ה לפרויקט "${projectToSwitch.name}" (מ-"${oldProjectName}").`,
        projectId: projectToSwitch.id,
      });
    }
  }, [projects, currentUser, currentProject, addActivityLogEntry]);


  const updateStageDetails = useCallback((stageId: string, details: Partial<Pick<Stage, 'status' | 'delayReason' | 'actualStartDate' | 'actualEndDate' | 'assignedUserIds'>>) => {
    if (!currentUser || !currentProject) return;
    
    setError(null); // Clear previous errors

    // Compliance check before completing a stage
    if (details.status === StageStatus.COMPLETED) {
      const stageItems = allComplianceChecklistItems.filter(item => item.stageId === stageId);
      const mandatoryItems = stageItems.filter(item => item.isMandatoryForCompletion !== false && item.status !== ChecklistItemStatus.NOT_APPLICABLE);
      const nonCompliantMandatoryItems = mandatoryItems.filter(item => item.status !== ChecklistItemStatus.PASS);

      if (nonCompliantMandatoryItems.length > 0) {
        const pendingCount = nonCompliantMandatoryItems.filter(i => i.status === ChecklistItemStatus.PENDING).length;
        const failedCount = nonCompliantMandatoryItems.filter(i => i.status === ChecklistItemStatus.FAIL).length;
        let errorMsg = "לא ניתן להשלים את השלב. ";
        if (pendingCount > 0) errorMsg += `${pendingCount} בדיקות תאימות הכרחיות עדיין ממתינות. `;
        if (failedCount > 0) errorMsg += `${failedCount} בדיקות תאימות הכרחיות נכשלו. `;
        errorMsg += "יש לוודא שכל הבדיקות עברו בהצלחה או סומנו כלא רלוונטיות.";
        setError(errorMsg);
        setIsLoading(false);
        return; 
      }
    }
    
    setIsLoading(true);
    setTimeout(() => { 
      let originalStage: Stage | undefined;
      let activityLogDescription = "";
      let professionalChangesDescription = "";

      setProjects(prevProjects => prevProjects.map(proj => {
        if (proj.id !== currentProjectId) return proj;

        originalStage = proj.stages.find(s => s.id === stageId);
        if (!originalStage) return proj;

        const oldAssignedIds = new Set(originalStage.assignedUserIds || []);
        const newAssignedIds = new Set(details.assignedUserIds || []);
        
        const usersAssigned: User[] = [];
        const usersUnassigned: User[] = [];

        newAssignedIds.forEach(id => {
            if (!oldAssignedIds.has(id)) {
                const user = MOCK_USERS.find(u => u.id === id);
                if (user) usersAssigned.push(user);
            }
        });
        oldAssignedIds.forEach(id => {
            if (!newAssignedIds.has(id)) {
                 const user = MOCK_USERS.find(u => u.id === id);
                if (user) usersUnassigned.push(user);
            }
        });

        if (usersAssigned.length > 0 || usersUnassigned.length > 0) {
            let changesParts = [];
            if (usersAssigned.length > 0) {
                changesParts.push(`שויכו: ${usersAssigned.map(u => u.name).join(', ')}`);
                usersAssigned.forEach(user => {
                    if (user.id !== currentUser.id) { 
                         addNotification({
                            userId: user.id,
                            type: NotificationType.STAGE_PROFESSIONAL_ASSIGNED,
                            message: `שויכת לשלב '${originalStage?.name}' בפרויקט '${currentProject.name}' על ידי ${currentUser.name}.`,
                            relatedItemId: stageId,
                            relatedItemType: 'stage',
                            projectId: currentProject.id,
                        });
                    }
                });
            }
            if (usersUnassigned.length > 0) {
                changesParts.push(`הוסרו: ${usersUnassigned.map(u => u.name).join(', ')}`);
                 usersUnassigned.forEach(user => {
                     if (user.id !== currentUser.id) {
                        addNotification({
                            userId: user.id,
                            type: NotificationType.STAGE_PROFESSIONAL_UNASSIGNED,
                            message: `הוסרת משיוך לשלב '${originalStage?.name}' בפרויקט '${currentProject.name}' על ידי ${currentUser.name}.`,
                            relatedItemId: stageId,
                            relatedItemType: 'stage',
                            projectId: currentProject.id,
                        });
                     }
                });
            }
            professionalChangesDescription = `${currentUser.name} עדכן/ה בעלי מקצוע לשלב '${originalStage?.name}': ${changesParts.join('; ')}.`;
        }


        let updatedStages = proj.stages.map(s =>
          s.id === stageId ? { ...s, ...details } : s
        );
        let newCurrentStageId = proj.currentStageId;
        const stageJustUpdatedInitial = updatedStages.find(s => s.id === stageId);

        if (stageJustUpdatedInitial) {
          let modifiedStage = { ...stageJustUpdatedInitial };
          if (modifiedStage.status === StageStatus.IN_PROGRESS && !modifiedStage.actualStartDate) {
            modifiedStage.actualStartDate = new Date().toISOString();
            if (!details.actualStartDate) details.actualStartDate = modifiedStage.actualStartDate;
          }
          if (modifiedStage.status === StageStatus.COMPLETED && !modifiedStage.actualEndDate) {
            modifiedStage.actualEndDate = new Date().toISOString();
             if (!details.actualEndDate) details.actualEndDate = modifiedStage.actualEndDate;
          }
          updatedStages = updatedStages.map(s => s.id === stageId ? modifiedStage : s);
          const currentVersionOfUpdatedStage = updatedStages.find(s => s.id === stageId)!;

          if (currentVersionOfUpdatedStage.status === StageStatus.COMPLETED && stageId === proj.currentStageId) {
            let nextFocusableStageIndex = -1;
            const indexOfCompletedStage = updatedStages.findIndex(s => s.id === stageId);
            for (let i = indexOfCompletedStage + 1; i < updatedStages.length; i++) {
              if (updatedStages[i].status !== StageStatus.COMPLETED) {
                nextFocusableStageIndex = i;
                break;
              }
            }
            if (nextFocusableStageIndex !== -1) {
              newCurrentStageId = updatedStages[nextFocusableStageIndex].id;
              if (updatedStages[nextFocusableStageIndex].status === StageStatus.NOT_STARTED) {
                const nextStageToStart = { ...updatedStages[nextFocusableStageIndex] };
                nextStageToStart.status = StageStatus.IN_PROGRESS;
                if (!nextStageToStart.actualStartDate) { 
                    nextStageToStart.actualStartDate = new Date().toISOString();
                }
                updatedStages = updatedStages.map((s, idx) =>
                  idx === nextFocusableStageIndex ? nextStageToStart : s
                );
              }
            }
          } else if (currentVersionOfUpdatedStage.status === StageStatus.IN_PROGRESS) {
            newCurrentStageId = stageId;
          }
        }
        
        if (originalStage && details.status && originalStage.status !== details.status) {
            activityLogDescription = `${currentUser.name} (${currentUser.role}) עדכן/ה סטטוס שלב '${originalStage?.name}' מ-'${originalStage.status}' ל-'${details.status}'.`;
        } else if (originalStage && (!details.status || originalStage.status === details.status) && !professionalChangesDescription) { 
            let changes: string[] = [];
            if (details.actualStartDate && originalStage.actualStartDate !== details.actualStartDate) {
                changes.push(`תאריך התחלה בפועל שונה ל-${new Date(details.actualStartDate).toLocaleDateString('he-IL')}`);
            }
            if (details.actualEndDate && originalStage.actualEndDate !== details.actualEndDate) {
                changes.push(`תאריך סיום בפועל שונה ל-${new Date(details.actualEndDate).toLocaleDateString('he-IL')}`);
            }
            if (details.delayReason && originalStage.delayReason !== details.delayReason) {
                changes.push(`סיבת עיכוב עודכנה ל-'${details.delayReason}'`);
            } else if (details.status !== StageStatus.DELAYED && originalStage.status === StageStatus.DELAYED && originalStage.delayReason){
                 changes.push(`סיבת עיכוב בוטלה`);
            }
            if (changes.length > 0) {
                activityLogDescription = `${currentUser.name} (${currentUser.role}) עדכן/ה פרטי שלב '${originalStage?.name}': ${changes.join(', ')}.`;
            }
        }
        return { ...proj, stages: updatedStages, currentStageId: newCurrentStageId };
      }));
      
      if (professionalChangesDescription && currentUser && currentProject && originalStage) {
        addActivityLogEntry({
          userId: currentUser.id,
          userName: currentUser.name,
          userRole: currentUser.role,
          actionType: ActivityActionType.STAGE_PROFESSIONALS_UPDATED,
          description: professionalChangesDescription,
          relatedItemId: stageId,
          relatedItemType: 'stage',
          projectId: currentProject.id,
        });
      }
      if (activityLogDescription && currentUser && currentProject && originalStage) {
        addActivityLogEntry({
          userId: currentUser.id,
          userName: currentUser.name,
          userRole: currentUser.role,
          actionType: (details.status && originalStage.status !== details.status) ? ActivityActionType.STAGE_STATUS_UPDATED : ActivityActionType.STAGE_DETAILS_UPDATED,
          description: activityLogDescription,
          relatedItemId: stageId,
          relatedItemType: 'stage',
          projectId: currentProject.id,
        });
      }


      if (originalStage && details.status && originalStage.status !== details.status && currentUser && currentProject) {
        const rolesToNotify: UserRole[] = [
          UserRole.PROJECT_MANAGER, UserRole.ARCHITECT, UserRole.ENGINEER, UserRole.FOREMAN, UserRole.CONTRACTOR,
          UserRole.ELECTRICIAN, UserRole.PLUMBER, UserRole.CONSTRUCTION_WORKER, UserRole.CLIENT,
        ];
        MOCK_USERS.forEach(user => {
          if (rolesToNotify.includes(user.role) && user.id !== currentUser.id) {
            addNotification({
              userId: user.id,
              type: NotificationType.STAGE_STATUS_UPDATE,
              message: `סטטוס השלב '${originalStage?.name}' בפרויקט '${currentProject.name}' עודכן ל-'${details.status}' על ידי ${currentUser.name}.`,
              relatedItemId: stageId,
              relatedItemType: 'stage',
              projectId: currentProject.id,
            });
          }
        });
      }
      setIsLoading(false);
    }, 300);
  }, [currentUser, currentProject, currentProjectId, addNotification, addActivityLogEntry, allComplianceChecklistItems]);
  
  const moveToNextStage = useCallback((newStageId: string) => {
    if (!currentUser || !currentProject) return;
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      let oldStageName = '', newStageName = '';
      setProjects(prevProjects => prevProjects.map(proj => {
        if (proj.id !== currentProjectId) return proj;
        
        const targetStage = proj.stages.find(s => s.id === newStageId);
        if (!targetStage) {
          setError("שלב לא תקין.");
          setIsLoading(false);
          return proj;
        }
        oldStageName = proj.stages.find(s => s.id === proj.currentStageId)?.name || 'לא ידוע';
        newStageName = targetStage.name;

        const currentFocusStageIndex = proj.stages.findIndex(s => s.id === proj.currentStageId);
        const newFocusStageIndex = proj.stages.findIndex(s => s.id === newStageId);
        
        let updatedStages = proj.stages;
        if (newFocusStageIndex > currentFocusStageIndex) {
            const prevStage = updatedStages[currentFocusStageIndex];
            if (prevStage.status === StageStatus.IN_PROGRESS || prevStage.status === StageStatus.DELAYED) {
                 updatedStages = updatedStages.map((s,idx) => idx === currentFocusStageIndex ? {...s, status: StageStatus.COMPLETED, actualEndDate: new Date().toISOString()} : s);
            }
            const newStage = updatedStages[newFocusStageIndex];
            if(newStage.status === StageStatus.NOT_STARTED){
                updatedStages = updatedStages.map((s,idx) => idx === newFocusStageIndex ? {...s, status: StageStatus.IN_PROGRESS, actualStartDate: new Date().toISOString()} : s);
            }
        }
        return { ...proj, currentStageId: newStageId, stages: updatedStages };
      }));

      if (currentUser && currentProject && oldStageName && newStageName && oldStageName !== newStageName) {
        addActivityLogEntry({
            userId: currentUser.id,
            userName: currentUser.name,
            userRole: currentUser.role,
            actionType: ActivityActionType.STAGE_FOCUS_CHANGED,
            description: `${currentUser.name} (${currentUser.role}) שינה את הפוקוס משלב '${oldStageName}' לשלב '${newStageName}' בפרויקט '${currentProject.name}'.`,
            relatedItemId: newStageId,
            relatedItemType: 'stage',
            projectId: currentProject.id,
        });
      }
      setIsLoading(false);
    }, 700);
  }, [currentUser, currentProject, currentProjectId, addActivityLogEntry]);

  const addTask = useCallback((newTaskData: Omit<Task, 'id' | 'createdAt' | 'projectId'>) => {
    if (!currentUser || !currentProject) return;
    const fullNewTask: Task = {
      ...newTaskData,
      id: `t${Date.now()}`,
      createdAt: new Date().toISOString(),
      projectId: currentProject.id,
      createdByUserId: currentUser.id, 
    };
    setAllTasks(prevTasks => [...prevTasks, fullNewTask]);

    let logDescription = `${currentUser.name} (${currentUser.role}) יצר/ה משימה חדשה: "${fullNewTask.title}" בפרויקט "${currentProject.name}".`;
    if (fullNewTask.assignedToUserId) {
        const assignee = MOCK_USERS.find(u => u.id === fullNewTask.assignedToUserId);
        logDescription += ` ושייך/ה אותה ל-${assignee?.name || 'לא ידוע'}.`;
    }
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.TASK_CREATED, description: logDescription,
        relatedItemId: fullNewTask.id, relatedItemType: 'task', projectId: currentProject.id,
    });

    if (fullNewTask.assignedToUserId && fullNewTask.assignedToUserId !== currentUser.id) {
      addNotification({
        userId: fullNewTask.assignedToUserId,
        type: NotificationType.NEW_TASK_ASSIGNED,
        message: `משימה חדשה "${fullNewTask.title}" שויכה לך בפרויקט "${currentProject.name}" על ידי ${currentUser.name}.`,
        relatedItemId: fullNewTask.id, relatedItemType: 'task', projectId: currentProject.id,
      });
    }
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);

  const updateTask = useCallback((updatedTask: Task) => {
    if (!currentUser || !currentProject) return;
    const originalTask = allTasks.find(task => task.id === updatedTask.id);
    setAllTasks(prevTasks => prevTasks.map(task => task.id === updatedTask.id ? {...updatedTask, updatedAt: new Date().toISOString()} : task));

    if (originalTask) {
        let changes: string[] = [];
        if (originalTask.title !== updatedTask.title) changes.push(`כותרת שונתה ל-"${updatedTask.title}"`);
        if (originalTask.description !== updatedTask.description) changes.push(`תיאור עודכן`);
        if (originalTask.status !== updatedTask.status) changes.push(`סטטוס שונה ל-"${updatedTask.status}"`);
        if (originalTask.priority !== updatedTask.priority) changes.push(`עדיפות שונתה ל-"${updatedTask.priority}"`);
        if (originalTask.assignedToUserId !== updatedTask.assignedToUserId) {
            const oldAssignee = originalTask.assignedToUserId ? MOCK_USERS.find(u => u.id === originalTask.assignedToUserId)?.name : 'לא משויך';
            const newAssignee = updatedTask.assignedToUserId ? MOCK_USERS.find(u => u.id === updatedTask.assignedToUserId)?.name : 'לא משויך';
            changes.push(`שיוך שונה מ-${oldAssignee || 'איש'} ל-${newAssignee || 'איש'}`);
        }
        // ... other change detections
        if (changes.length > 0) {
            addActivityLogEntry({
                userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
                actionType: ActivityActionType.TASK_UPDATED,
                description: `${currentUser.name} (${currentUser.role}) עדכן/ה משימה "${originalTask.title}" בפרויקט "${currentProject.name}": ${changes.join(', ')}.`,
                relatedItemId: updatedTask.id, relatedItemType: 'task', projectId: currentProject.id,
            });
        }
    }
    
    if (originalTask && originalTask.status !== updatedTask.status && currentProject) {
      if (updatedTask.assignedToUserId && updatedTask.assignedToUserId !== currentUser.id) {
        addNotification({ userId: updatedTask.assignedToUserId, type: NotificationType.TASK_STATUS_UPDATED, message: `סטטוס המשימה "${updatedTask.title}" בפרויקט "${currentProject.name}" עודכן ל-'${updatedTask.status}' על ידי ${currentUser.name}.`, relatedItemId: updatedTask.id, relatedItemType: 'task', projectId: currentProject.id});
      }
      if (updatedTask.createdByUserId && updatedTask.createdByUserId !== currentUser.id && updatedTask.createdByUserId !== updatedTask.assignedToUserId) {
         addNotification({ userId: updatedTask.createdByUserId, type: NotificationType.TASK_STATUS_UPDATED, message: `סטטוס המשימה "${updatedTask.title}" (שנוצרה על ידך) בפרויקט "${currentProject.name}" עודכן ל-'${updatedTask.status}' על ידי ${currentUser.name}.`, relatedItemId: updatedTask.id, relatedItemType: 'task', projectId: currentProject.id});
      }
      const managerialRolesToNotify: UserRole[] = [UserRole.PROJECT_MANAGER, UserRole.FOREMAN, UserRole.CLIENT];
      if (!managerialRolesToNotify.includes(currentUser.role)) {
        MOCK_USERS.forEach(user => {
          if (managerialRolesToNotify.includes(user.role) && user.id !== currentUser.id && user.id !== updatedTask.assignedToUserId && user.id !== updatedTask.createdByUserId) {
            addNotification({ userId: user.id, type: NotificationType.TASK_STATUS_UPDATED, message: `סטטוס המשימה "${updatedTask.title}" בפרויקט "${currentProject.name}" עודכן ל-'${updatedTask.status}' על ידי ${currentUser.name} (${currentUser.role}).`, relatedItemId: updatedTask.id, relatedItemType: 'task', projectId: currentProject.id});
          }
        });
      }
    }
  }, [currentUser, allTasks, currentProject, addNotification, addActivityLogEntry]);
  
  const deleteTask = useCallback((taskId: string) => {
    const taskToDelete = allTasks.find(task => task.id === taskId);
    setAllTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    if (taskToDelete && currentUser && currentProject) {
      addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.TASK_DELETED,
        description: `${currentUser.name} (${currentUser.role}) מחק/ה את המשימה "${taskToDelete.title}" מפרויקט "${currentProject.name}".`,
        relatedItemId: taskId, relatedItemType: 'task', projectId: currentProject.id,
      });
    }
  }, [allTasks, currentUser, currentProject, addActivityLogEntry]);

  const addChatMessage = useCallback((threadId: string, messageText: string) => {
    if (!currentUser || !currentProject) return;
    const newMessage: ChatMessage = {
      id: `m${Date.now()}`, threadId, senderId: currentUser.id, senderName: currentUser.name, text: messageText, timestamp: new Date().toISOString(),
    };
    let targetThread: ChatThread | undefined;
    setAllChatThreads(prevThreads => 
      prevThreads.map(thread => {
        if (thread.id === threadId) {
          targetThread = thread;
          return { ...thread, messages: [...thread.messages, newMessage], lastMessageAt: newMessage.timestamp };
        }
        return thread;
      })
    );
    if(targetThread){
        addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.CHAT_MESSAGE_SENT,
            description: `${currentUser.name} (${currentUser.role}) שלח/ה הודעה בשיחה "${targetThread.name}" בפרויקט "${currentProject.name}": "${messageText.substring(0, 50)}${messageText.length > 50 ? '...' : ''}".`,
            relatedItemId: threadId, relatedItemType: 'chat', projectId: currentProject.id,
        });
        targetThread.participantIds.forEach(participantId => {
            if(participantId !== currentUser.id){
                addNotification({ userId: participantId, type: NotificationType.NEW_CHAT_MESSAGE, message: `הודעה חדשה מ-${currentUser.name} בשיחה "${targetThread?.name}" בפרויקט "${currentProject.name}"`, relatedItemId: threadId, relatedItemType: 'chat', projectId: currentProject.id})
            }
        })
    }
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);

  const markAttendance = useCallback((userId: string, type: 'checkIn' | 'checkOut') => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString();
    let loggedAction = false;
    setAllAttendanceRecords(prevRecords => {
      const existingRecord = prevRecords.find(r => r.userId === userId && r.date === today);
      if (existingRecord) {
        if ((type === 'checkIn' && !existingRecord.checkInTime) || (type === 'checkOut' && existingRecord.checkInTime && !existingRecord.checkOutTime)) {
            loggedAction = true;
        }
        return prevRecords.map(r => 
          r.id === existingRecord.id 
            ? { ...r, checkInTime: type === 'checkIn' ? now : r.checkInTime, checkOutTime: type === 'checkOut' ? now : r.checkOutTime, hoursWorked: type === 'checkOut' && r.checkInTime ? parseFloat(((new Date(now).getTime() - new Date(r.checkInTime).getTime()) / (1000 * 60 * 60)).toFixed(2)) : r.hoursWorked } 
            : r
        );
      } else if (type === 'checkIn') {
        loggedAction = true;
        return [...prevRecords, { id: `att${Date.now()}`, userId, date: today, checkInTime: now }];
      }
      return prevRecords;
    });
    if (loggedAction && currentUser && currentProject) { 
        const userPerformingAction = MOCK_USERS.find(u => u.id === userId);
        addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.ATTENDANCE_MARKED,
            description: `${currentUser.name} דיווח/ה ${type === 'checkIn' ? 'כניסה' : 'יציאה'} עבור ${userPerformingAction?.name || 'משתמש'} בשעה ${new Date(now).toLocaleTimeString('he-IL')}.`,
            relatedItemId: userId, relatedItemType: 'user', projectId: currentProject.id, 
        });
    }
  }, [currentUser, currentProject, addActivityLogEntry]);

   const addProjectDocument = useCallback((docData: Omit<ProjectDocument, 'id' | 'uploadDate' | 'projectId' | 'uploadedByUserId' | 'status' >, file?: File) => {
    if (!currentUser || !currentProject) return;
    const requiredSignaturesForNewDoc: Signature[] = []; 
    const newDocument: ProjectDocument = {
      ...docData, id: `doc${Date.now()}`, projectId: currentProject.id, uploadedByUserId: currentUser.id,
      uploadDate: new Date().toISOString(), requiredSignatures: requiredSignaturesForNewDoc, 
      status: requiredSignaturesForNewDoc.length > 0 ? 'ממתין לחתימות' : 'טיוטה',
      fileName: file?.name, fileSize: file?.size, fileUrl: file ? `/documents/mock-${file.name}` : undefined, 
    };
    setAllProjectDocuments(prevDocs => [newDocument, ...prevDocs]);
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.DOCUMENT_UPLOADED,
        description: `${currentUser.name} העלה/ה מסמך "${newDocument.name}" לפרויקט "${currentProject.name}".`,
        relatedItemId: newDocument.id, relatedItemType: 'document', projectId: currentProject.id,
    });
    newDocument.requiredSignatures.forEach(sig => { 
        if (sig.userId !== currentUser.id) { addNotification({ userId: sig.userId, type: NotificationType.DOCUMENT_SIGNATURE_REQUESTED, message: `מסמך "${newDocument.name}" בפרויקט "${currentProject.name}" ממתין לחתימתך.`, relatedItemId: newDocument.id, relatedItemType: 'document', projectId: currentProject.id }); }
    });
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);
  
  const signDocument = useCallback((documentId: string, userIdToSign: string) => {
    if (!currentUser || currentUser.id !== userIdToSign || !currentProject) { setError("אינך מורשה לחתום או שאין פרויקט פעיל."); return; }
    let signedDoc: ProjectDocument | undefined;
    setAllProjectDocuments(prevDocs => 
      prevDocs.map(doc => {
        if (doc.id === documentId) {
          const updatedSignatures = doc.requiredSignatures.map(sig => sig.userId === userIdToSign ? { ...sig, status: SignatureStatus.SIGNED, signedAt: new Date().toISOString(), roleAtSigning: currentUser.role } : sig );
          const allSigned = updatedSignatures.length > 0 && updatedSignatures.every(sig => sig.status === SignatureStatus.SIGNED);
          signedDoc = { ...doc, requiredSignatures: updatedSignatures, status: allSigned ? 'חתום במלואו' : (updatedSignatures.some(s => s.status === SignatureStatus.SIGNED) ? 'חתום חלקית' : doc.status) };
          return signedDoc;
        }
        return doc;
      })
    );
    if (signedDoc) {
        addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.DOCUMENT_SIGNED,
            description: `${currentUser.name} חתם/ה על מסמך "${signedDoc.name}" בפרויקט "${currentProject.name}".`,
            relatedItemId: signedDoc.id, relatedItemType: 'document', projectId: currentProject.id,
        });
        if (signedDoc.uploadedByUserId !== currentUser.id) {
            addNotification({ userId: signedDoc.uploadedByUserId, type: NotificationType.DOCUMENT_SIGNED, message: `${currentUser.name} חתם על מסמך "${signedDoc.name}" בפרויקט "${currentProject.name}".`, relatedItemId: signedDoc.id, relatedItemType: 'document', projectId: currentProject.id });
        }
    }
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);

  const addBudgetItem = useCallback((item: Omit<BudgetItem, 'id' | 'projectId'>) => {
    if(!currentProject || !currentUser) return;
    const newBudgetItem: BudgetItem = { ...item, id: `b${Date.now()}`, projectId: currentProject.id, };
    setAllBudgetItems(prev => [...prev, newBudgetItem]);
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.BUDGET_ITEM_ADDED,
        description: `${currentUser.name} הוסיף/ה סעיף תקציב "${newBudgetItem.name}" (₪${newBudgetItem.budgetedAmount.toLocaleString()}) לפרויקט "${currentProject.name}".`,
        relatedItemId: newBudgetItem.id, relatedItemType: 'project', projectId: currentProject.id,
    });
  }, [currentProject, currentUser, addActivityLogEntry]);

  const addExpense = useCallback((item: Omit<Expense, 'id' | 'projectId'>) => {
    if (!currentUser || !currentProject) return;
    const newExpense: Expense = { ...item, id: `e${Date.now()}`, projectId: currentProject.id, paidByUserId: item.paidByUserId || currentUser.id, };
    setAllExpenses(prev => [...prev, newExpense]);
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.EXPENSE_ADDED,
        description: `${currentUser.name} הוסיף/ה הוצאה "${newExpense.description}" (₪${newExpense.amount.toLocaleString()}) לפרויקט "${currentProject.name}".`,
        relatedItemId: newExpense.id, relatedItemType: 'project', projectId: currentProject.id,
    });
  }, [currentProject, currentUser, addActivityLogEntry]);

  const addSiteMedia = useCallback((mediaData: Omit<SiteMedia, 'id' | 'projectId' | 'uploadedByUserId' | 'uploadDate' | 'fileUrl' | 'fileName' | 'mimeType'>, file: File) => {
    if (!currentUser || !currentProject) return;
    const newMediaItem: SiteMedia = {
      ...mediaData, id: `sm${Date.now()}`, projectId: currentProject.id, uploadedByUserId: currentUser.id,
      uploadDate: new Date().toISOString(), fileName: file.name, mimeType: file.type, fileUrl: `/media/mock-${file.name}`, 
    };
    setAllSiteMediaItems(prev => [newMediaItem, ...prev]);
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.SITE_MEDIA_UPLOADED,
        description: `${currentUser.name} העלה/ה מדיה "${newMediaItem.fileName}" לפרויקט "${currentProject.name}".`,
        relatedItemId: newMediaItem.id, relatedItemType: 'project', projectId: currentProject.id,
    });
  }, [currentUser, currentProject, addActivityLogEntry]);

  const generateMockReport = useCallback((reportType: ReportType, title: string) => {
    if (!currentUser || !currentProject) return;
    const now = new Date();
    const report: ProjectReport = {
      id: `rep${Date.now()}`, projectId: currentProject.id, generatedByUserId: currentUser.id, reportType,
      title: title || `${reportType} Report - ${now.toLocaleDateString('he-IL')}`, generatedAt: now.toISOString(),
      content: `זהו דוח ${reportType} לדוגמה שנוצר בתאריך ${now.toLocaleString('he-IL')} עבור פרויקט ${currentProject.name}.`,
      coveredPeriodStart: new Date(now.setDate(now.getDate() - (reportType === 'שבועי' ? 7 : 1))).toISOString(), coveredPeriodEnd: new Date().toISOString(),
    };
    setAllProjectReports(prev => [report, ...prev]);
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.REPORT_GENERATED,
        description: `${currentUser.name} הפיק/ה דוח ${reportType} "${report.title}" לפרויקט "${currentProject.name}".`,
        relatedItemId: report.id, relatedItemType: 'project', projectId: currentProject.id,
    });
  }, [currentUser, currentProject, addActivityLogEntry]);

  const addIssue = useCallback((issueData: Omit<Issue, 'id' | 'projectId' | 'reportedByUserId' | 'reportedAt' | 'resolvedByUserId' | 'resolvedAt'>) => {
    if (!currentUser || !currentProject) return;
    const newIssue: Issue = {
      ...issueData, id: `issue${Date.now()}`, projectId: currentProject.id, reportedByUserId: currentUser.id,
      reportedAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    setAllIssues(prev => [newIssue, ...prev]);
    let logDescription = `${currentUser.name} פתח/ה תקלה "${newIssue.title}" בפרויקט "${currentProject.name}".`;
    if (newIssue.assignedToUserId) {
        const assignee = MOCK_USERS.find(u => u.id === newIssue.assignedToUserId);
        logDescription += ` ושייך/ה אותה ל-${assignee?.name || 'לא ידוע'}.`;
    }
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.ISSUE_CREATED, description: logDescription,
        relatedItemId: newIssue.id, relatedItemType: 'issue', projectId: currentProject.id,
    });
    if (newIssue.assignedToUserId && newIssue.assignedToUserId !== currentUser.id) {
        addNotification({ userId: newIssue.assignedToUserId, type: NotificationType.ISSUE_ASSIGNED, message: `תקלה "${newIssue.title}" בפרויקט "${currentProject.name}" שויכה לטיפולך.`, relatedItemId: newIssue.id, relatedItemType: 'issue', projectId: currentProject.id});
    }
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);

  const updateIssue = useCallback((updatedIssueData: Issue) => {
    if(!currentUser || !currentProject) return;
    const originalIssue = allIssues.find(i => i.id === updatedIssueData.id);
    let finalIssueData = { ...updatedIssueData, updatedAt: new Date().toISOString() };
    if ((updatedIssueData.status === IssueStatus.RESOLVED || updatedIssueData.status === IssueStatus.CLOSED)) {
      if (!originalIssue || originalIssue.status !== updatedIssueData.status || (!finalIssueData.resolvedByUserId || !finalIssueData.resolvedAt) ) {
          finalIssueData = { ...finalIssueData, resolvedByUserId: finalIssueData.resolvedByUserId || currentUser.id, resolvedAt: finalIssueData.resolvedAt || new Date().toISOString() };
      }
    } else { finalIssueData = { ...finalIssueData, resolvedByUserId: undefined, resolvedAt: undefined }; }
    setAllIssues(prev => prev.map(issue => issue.id === finalIssueData.id ? finalIssueData : issue));

    if (originalIssue) {
        let changes: string[] = [];
        if (originalIssue.title !== finalIssueData.title) changes.push(`כותרת שונתה ל-"${finalIssueData.title}"`);
        if (originalIssue.status !== finalIssueData.status) changes.push(`סטטוס שונה ל-"${finalIssueData.status}"`);
        // Add other fields
        if (changes.length > 0) {
            addActivityLogEntry({
                userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
                actionType: ActivityActionType.ISSUE_UPDATED,
                description: `${currentUser.name} (${currentUser.role}) עדכן/ה תקלה "${originalIssue.title}" בפרויקט "${currentProject.name}": ${changes.join(', ')}.`,
                relatedItemId: finalIssueData.id, relatedItemType: 'issue', projectId: currentProject.id,
            });
        }
    }
    
    if(originalIssue && originalIssue.status !== finalIssueData.status && currentProject){
        if(finalIssueData.assignedToUserId && finalIssueData.assignedToUserId !== currentUser.id){ addNotification({ userId: finalIssueData.assignedToUserId, type: NotificationType.ISSUE_STATUS_UPDATED, message: `סטטוס התקלה "${finalIssueData.title}" בפרויקט "${currentProject.name}" עודכן ל-'${finalIssueData.status}'.`, relatedItemId: finalIssueData.id, relatedItemType: 'issue', projectId: currentProject.id}); }
        if(finalIssueData.reportedByUserId && finalIssueData.reportedByUserId !== currentUser.id && finalIssueData.reportedByUserId !== finalIssueData.assignedToUserId){ addNotification({ userId: finalIssueData.reportedByUserId, type: NotificationType.ISSUE_STATUS_UPDATED, message: `סטטוס התקלה "${finalIssueData.title}" (שדיווחת) בפרויקט "${currentProject.name}" עודכן ל-'${finalIssueData.status}'.`, relatedItemId: finalIssueData.id, relatedItemType: 'issue', projectId: currentProject.id});}
        const managerialRolesToNotify: UserRole[] = [UserRole.PROJECT_MANAGER, UserRole.FOREMAN, UserRole.CLIENT];
        if (!managerialRolesToNotify.includes(currentUser.role)) {
            MOCK_USERS.forEach(user => { if (managerialRolesToNotify.includes(user.role) && user.id !== currentUser.id && user.id !== finalIssueData.assignedToUserId && user.id !== finalIssueData.reportedByUserId ) { addNotification({ userId: user.id, type: NotificationType.ISSUE_STATUS_UPDATED, message: `סטטוס התקלה "${finalIssueData.title}" בפרויקט "${currentProject.name}" עודכן ל-'${finalIssueData.status}' על ידי ${currentUser.name} (${currentUser.role}).`, relatedItemId: finalIssueData.id, relatedItemType: 'issue', projectId: currentProject.id}); } });
        }
    }
  }, [currentUser, allIssues, currentProject, addNotification, addActivityLogEntry]);

  const deleteIssue = useCallback((issueId: string) => {
    const issueToDelete = allIssues.find(i => i.id === issueId);
    setAllIssues(prev => prev.filter(issue => issue.id !== issueId));
    if (issueToDelete && currentUser && currentProject) {
      addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.ISSUE_DELETED,
        description: `${currentUser.name} מחק/ה תקלה "${issueToDelete.title}" מפרויקט "${currentProject.name}".`,
        relatedItemId: issueId, relatedItemType: 'issue', projectId: currentProject.id,
      });
    }
  }, [allIssues, currentUser, currentProject, addActivityLogEntry]);

  const addCalendarEvent = useCallback((eventData: Omit<CalendarEvent, 'id' | 'projectId' | 'createdByUserId'>) => {
    if (!currentUser || !currentProject) return;
    const newEvent: CalendarEvent = {
      ...eventData, id: `calev${Date.now()}`, projectId: currentProject.id, createdByUserId: currentUser.id,
    };
    setAllCalendarEvents(prev => [...prev, newEvent].sort((a,b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()));
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.CALENDAR_EVENT_CREATED,
        description: `${currentUser.name} יצר/ה אירוע "${newEvent.title}" ביומן פרויקט "${currentProject.name}".`,
        relatedItemId: newEvent.id, relatedItemType: 'calendar', projectId: currentProject.id,
    });
    newEvent.participantUserIds.forEach(participantId => { 
        if(participantId !== currentUser.id){ addNotification({ userId: participantId, type: NotificationType.CALENDAR_EVENT_INVITE, message: `הוזמנת לאירוע "${newEvent.title}" בפרויקט "${currentProject.name}".`, relatedItemId: newEvent.id, relatedItemType: 'calendar', projectId: currentProject.id}); }
    });
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);

  const updateCalendarEvent = useCallback((updatedEventData: CalendarEvent) => {
    if (!currentUser || !currentProject) return;
    const originalEvent = allCalendarEvents.find(e => e.id === updatedEventData.id);
    setAllCalendarEvents(prev => prev.map(event => event.id === updatedEventData.id ? updatedEventData : event).sort((a,b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()));
    if (originalEvent) {
        addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.CALENDAR_EVENT_UPDATED,
            description: `${currentUser.name} עדכן/ה אירוע "${originalEvent.title}" ביומן פרויקט "${currentProject.name}".`,
            relatedItemId: updatedEventData.id, relatedItemType: 'calendar', projectId: currentProject.id,
        });
    }
  }, [currentUser, currentProject, allCalendarEvents, addActivityLogEntry]);

  const deleteCalendarEvent = useCallback((eventId: string) => {
    const eventToDelete = allCalendarEvents.find(e => e.id === eventId);
    setAllCalendarEvents(prev => prev.filter(event => event.id !== eventId));
    if (eventToDelete && currentUser && currentProject) {
        addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.CALENDAR_EVENT_DELETED,
            description: `${currentUser.name} מחק/ה אירוע "${eventToDelete.title}" מיומן פרויקט "${currentProject.name}".`,
            relatedItemId: eventId, relatedItemType: 'calendar', projectId: currentProject.id,
        });
    }
  }, [allCalendarEvents, currentUser, currentProject, addActivityLogEntry]);

  const addDeliveryRequest = useCallback((requestData: Omit<DeliveryRequest, 'id' | 'projectId' | 'createdByUseriD'>) => {
    if (!currentUser || !currentProject) return;
    const newRequest: DeliveryRequest = {
      ...requestData, id: `delreq${Date.now()}`, projectId: currentProject.id, createdByUseriD: currentUser.id,
    };
    setAllDeliveryRequests(prev => [newRequest, ...prev].sort((a,b) => new Date(b.requestedDeliveryDate).getTime() - new Date(a.requestedDeliveryDate).getTime()));
    addActivityLogEntry({
        userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
        actionType: ActivityActionType.DELIVERY_REQUEST_CREATED,
        description: `${currentUser.name} יצר/ה בקשת משלוח ל-"${newRequest.materialName}" בפרויקט "${currentProject.name}".`,
        relatedItemId: newRequest.id, relatedItemType: 'delivery', projectId: currentProject.id,
    });
    const supplierUser = MOCK_USERS.find(u => u.id === newRequest.supplierNameOrId && u.role === UserRole.SUPPLIER);
    if (supplierUser && supplierUser.id !== currentUser.id) { addNotification({ userId: supplierUser.id, type: NotificationType.DELIVERY_STATUS_UPDATE, message: `בקשת משלוח חדשה ל-"${newRequest.materialName}" התקבלה עבור פרויקט "${currentProject.name}".`, relatedItemId: newRequest.id, relatedItemType: 'delivery', projectId: currentProject.id }); }
  }, [currentUser, currentProject, addNotification, addActivityLogEntry]);

  const updateDeliveryRequest = useCallback((updatedRequestData: DeliveryRequest) => {
    if (!currentUser || !currentProject) return;
    const originalRequest = allDeliveryRequests.find(req => req.id === updatedRequestData.id);
    setAllDeliveryRequests(prev => prev.map(req => req.id === updatedRequestData.id ? updatedRequestData : req).sort((a,b) => new Date(b.requestedDeliveryDate).getTime() - new Date(a.requestedDeliveryDate).getTime()));
    if (originalRequest) {
        addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.DELIVERY_REQUEST_UPDATED,
            description: `${currentUser.name} עדכן/ה בקשת משלוח "${originalRequest.materialName}" (סטטוס: ${updatedRequestData.status}) בפרויקט "${currentProject.name}".`,
            relatedItemId: updatedRequestData.id, relatedItemType: 'delivery', projectId: currentProject.id,
        });
    }
    if (originalRequest && originalRequest.status !== updatedRequestData.status && currentProject) {
        if (updatedRequestData.createdByUseriD !== currentUser.id) { addNotification({ userId: updatedRequestData.createdByUseriD, type: NotificationType.DELIVERY_STATUS_UPDATE, message: `סטטוס בקשת משלוח "${updatedRequestData.materialName}" בפרויקט "${currentProject.name}" עודכן ל-'${updatedRequestData.status}'.`, relatedItemId: updatedRequestData.id, relatedItemType: 'delivery', projectId: currentProject.id});}
        const supplierUser = MOCK_USERS.find(u => u.id === updatedRequestData.supplierNameOrId && u.role === UserRole.SUPPLIER);
        if (supplierUser && supplierUser.id !== currentUser.id && supplierUser.id !== updatedRequestData.createdByUseriD ) { addNotification({ userId: supplierUser.id, type: NotificationType.DELIVERY_STATUS_UPDATE, message: `סטטוס בקשת משלוח "${updatedRequestData.materialName}" בפרויקט "${currentProject.name}" עודכן ל-'${updatedRequestData.status}'.`, relatedItemId: updatedRequestData.id, relatedItemType: 'delivery', projectId: currentProject.id}); }
    }
  }, [currentUser, allDeliveryRequests, currentProject, addNotification, addActivityLogEntry]);

  // Building Standards Handlers
  const updateComplianceChecklistItem = useCallback((updatedItem: ComplianceChecklistItem) => {
    if (!currentUser || !currentProject) return;
    
    const originalItem = allComplianceChecklistItems.find(item => item.id === updatedItem.id);
    
    setAllComplianceChecklistItems(prev => prev.map(item => 
      item.id === updatedItem.id 
        ? { ...updatedItem, checkedByUserId: currentUser.id, checkedAt: new Date().toISOString() } 
        : item
    ));

    if (originalItem) {
      let changes: string[] = [];
      if (originalItem.status !== updatedItem.status) changes.push(`סטטוס שונה ל-'${updatedItem.status}'`);
      if (originalItem.notes !== updatedItem.notes) changes.push(`הערות עודכנו`);
      if (originalItem.severity !== updatedItem.severity) changes.push(`חומרה שונתה ל-'${updatedItem.severity || ''}'`);

      if (changes.length > 0) {
         addActivityLogEntry({
            userId: currentUser.id, userName: currentUser.name, userRole: currentUser.role,
            actionType: ActivityActionType.COMPLIANCE_CHECKLIST_ITEM_UPDATED,
            description: `${currentUser.name} עדכן/ה בדיקת תאימות "${originalItem.title}": ${changes.join(', ')}.`,
            relatedItemId: updatedItem.id, relatedItemType: 'complianceChecklistItem', projectId: currentProject.id,
        });
      }

      if (updatedItem.status === ChecklistItemStatus.FAIL && originalItem.status !== ChecklistItemStatus.FAIL) {
          MOCK_USERS.forEach(user => { // Notify PMs and Foremen
              if ((user.role === UserRole.PROJECT_MANAGER || user.role === UserRole.FOREMAN) && user.id !== currentUser.id) {
                  addNotification({
                      userId: user.id,
                      type: NotificationType.NON_COMPLIANCE_REPORTED,
                      message: `אי-התאמה "${updatedItem.title}" זוהתה בשלב "${currentProject.stages.find(s=>s.id === updatedItem.stageId)?.name}" בפרויקט "${currentProject.name}".`,
                      relatedItemId: updatedItem.id, relatedItemType: 'complianceChecklistItem', projectId: currentProject.id,
                  });
              }
          });
      }
    }
  }, [currentUser, currentProject, allComplianceChecklistItems, addActivityLogEntry, addNotification]);

  const getComplianceStatusForStage = useCallback((stageId: string): { status: StageComplianceStatus; summary: string } => {
    const itemsForStage = allComplianceChecklistItems.filter(item => item.stageId === stageId);
    if (itemsForStage.length === 0) return { status: 'NotChecked', summary: 'אין בדיקות מוגדרות' };

    const mandatoryItems = itemsForStage.filter(item => item.isMandatoryForCompletion !== false);
    const failedItems = mandatoryItems.filter(item => item.status === ChecklistItemStatus.FAIL);
    const pendingItems = mandatoryItems.filter(item => item.status === ChecklistItemStatus.PENDING);
    
    if (failedItems.length > 0) {
        const criticalFailures = failedItems.filter(f => f.severity === ComplianceCheckSeverity.CRITICAL).length;
        if (criticalFailures > 0) {
            return { status: 'NonCompliantCritical', summary: `${failedItems.length} אי-התאמות (${criticalFailures} קריטיות)` };
        }
        return { status: 'NonCompliantImportant', summary: `${failedItems.length} אי-התאמות (לא קריטיות)` };
    }
    if (pendingItems.length > 0) {
      return { status: 'PendingChecks', summary: `${pendingItems.length} בדיקות ממתינות` };
    }
    // All mandatory items are either PASS or NOT_APPLICABLE
    if (mandatoryItems.every(item => item.status === ChecklistItemStatus.PASS || item.status === ChecklistItemStatus.NOT_APPLICABLE)) {
        return { status: 'Compliant', summary: 'כל הבדיקות ההכרחיות עברו' };
    }
    // This case should ideally not be reached if logic above is correct, but as a fallback:
    return { status: 'PendingChecks', summary: 'בדיקות בתהליך' };
  }, [allComplianceChecklistItems]);

  // Update project stages with compliance status
   useEffect(() => {
    if (currentProject) {
      // בדיקה אם יש צורך בעדכון סטטוס התאימות
      const needsUpdate = currentProject.stages.some(stage => {
        const { status, summary } = getComplianceStatusForStage(stage.id);
        return stage.complianceStatus !== status || stage.complianceSummary !== summary;
      });
      
      // עדכון רק אם יש שינוי בסטטוס התאימות
      if (needsUpdate) {
        setProjects(prevProjects =>
          prevProjects.map(proj =>
            proj.id === currentProject.id
              ? {
                  ...proj,
                  stages: proj.stages.map(stage => {
                    const { status, summary } = getComplianceStatusForStage(stage.id);
                    return { ...stage, complianceStatus: status, complianceSummary: summary };
                  }),
                }
              : proj
          )
        );
      }
    }
  }, [currentProject, getComplianceStatusForStage, allComplianceChecklistItems]); // Removed setProjects from dependencies


  const currentFocusedStageIndex = useMemo(() => {
    if (!currentProject) return -1;
    return currentProject.stages.findIndex(stage => stage.id === currentProject.currentStageId);
  }, [currentProject]);

  const canUpdateStageDetails = useMemo(() => { 
    return currentUser && AUTHORIZED_ROLES_TO_UPDATE_STAGE.includes(currentUser.role);
  }, [currentUser]);
  
  const canManageCompliance = useMemo(() => {
    return currentUser && AUTHORIZED_ROLES_TO_MANAGE_COMPLIANCE.includes(currentUser.role);
  }, [currentUser]);

  const markNotificationAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n));
  }, []);

  const markAllNotificationsAsReadForCurrentUser = useCallback(() => {
    if (!currentUser) return;
    setNotifications(prev => 
        prev.map(n => n.userId === currentUser.id ? { ...n, isRead: true } : n)
    );
  }, [currentUser]);
  
  const checkForOverdueItemsAndNotify = useCallback(() => {
    if (!currentProject || !currentUser) return;

    const todayStr = new Date().toISOString().split('T')[0];

    // Check overdue tasks
    allTasks
        .filter(task => task.projectId === currentProject.id && 
                       task.dueDate && task.dueDate < todayStr && 
                       task.status !== TaskStatus.COMPLETED && task.status !== TaskStatus.REJECTED) 
        .forEach(task => {
            MOCK_USERS.forEach(user => {
                if (user.role === UserRole.FOREMAN) { // Example: Notify foremen
                    const alreadyNotified = notifications.some(n => 
                        n.type === NotificationType.TASK_OVERDUE && 
                        n.relatedItemId === task.id && 
                        n.userId === user.id &&
                        n.projectId === currentProject.id
                    );
                    if (!alreadyNotified) {
                        addNotification({
                            userId: user.id,
                            type: NotificationType.TASK_OVERDUE,
                            message: `המשימה "${task.title}" בפרויקט "${currentProject.name}" עברה את תאריך היעד (${new Date(task.dueDate!).toLocaleDateString('he-IL')}).`,
                            relatedItemId: task.id,
                            relatedItemType: 'task',
                            projectId: currentProject.id,
                        });
                    }
                }
            });
        });

    // Check overdue issues
    allIssues
        .filter(issue => issue.projectId === currentProject.id &&
                        issue.targetResolutionDate && issue.targetResolutionDate < todayStr &&
                        issue.status !== IssueStatus.RESOLVED && issue.status !== IssueStatus.CLOSED && issue.status !== IssueStatus.REJECTED)
        .forEach(issue => {
            MOCK_USERS.forEach(user => {
                if (user.role === UserRole.FOREMAN) { // Example: Notify foremen
                     const alreadyNotified = notifications.some(n => 
                        n.type === NotificationType.ISSUE_OVERDUE && 
                        n.relatedItemId === issue.id && 
                        n.userId === user.id &&
                        n.projectId === currentProject.id
                    );
                    if(!alreadyNotified){
                        addNotification({
                            userId: user.id,
                            type: NotificationType.ISSUE_OVERDUE,
                            message: `התקלה "${issue.title}" בפרויקט "${currentProject.name}" עברה את תאריך היעד לטיפול (${new Date(issue.targetResolutionDate!).toLocaleDateString('he-IL')}).`,
                            relatedItemId: issue.id,
                            relatedItemType: 'issue',
                            projectId: currentProject.id,
                        });
                    }
                }
            });
        });
  }, [currentProject, allTasks, allIssues, addNotification, notifications, currentUser]); // Added currentUser to dependency array

  useEffect(() => {
    if(currentUser && currentProject) {
        checkForOverdueItemsAndNotify();
    }
    // Set up interval for periodic checks if needed
    // const intervalId = setInterval(checkForOverdueItemsAndNotify, 1000 * 60 * 60); // e.g., every hour
    // return () => clearInterval(intervalId);
  }, [currentUser, currentProject, checkForOverdueItemsAndNotify]);


  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} users={MOCK_USERS} isLoading={isLoading} error={error} projectsCount={projects.length} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header 
        currentUser={currentUser} 
        currentProject={currentProject}
        projects={projects}
        onSwitchProject={switchProject}
        onLogout={handleLogout} 
        onOpenUserProfile={() => setIsUserProfileModalOpen(true)}
        notifications={notifications}
        onMarkNotificationAsRead={markNotificationAsRead}
        onMarkAllNotificationsAsRead={markAllNotificationsAsReadForCurrentUser}
      />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-400 rounded-md text-center">
            שגיאה: {error}
          </div>
        )}
        <Dashboard
          currentProject={currentProject}
          projects={projects} 
          onAddProject={addProject} 
          currentUser={currentUser}
          onUpdateStageDetails={updateStageDetails}
          onMoveToNextStage={moveToNextStage}
          currentFocusedStageIndex={currentFocusedStageIndex}
          canUpdateStageDetails={canUpdateStageDetails}
          canManageCompliance={canManageCompliance}
          
          tasks={tasks}
          chatThreads={chatThreads}
          attendanceRecords={attendanceRecords}
          projectDocuments={projectDocuments}
          budgetItems={budgetItems}
          expenses={expenses}
          siteMediaItems={siteMediaItems}
          projectReports={projectReports}
          issues={issues}
          calendarEvents={calendarEvents}
          deliveryRequests={deliveryRequests}
          notifications={notifications}
          activityLog={activityLog}
          buildingStandards={allBuildingStandards}
          complianceChecklistItems={complianceChecklistItems} // Pass all items
          
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
          onAddChatMessage={addChatMessage}
          onMarkAttendance={markAttendance}
          onAddProjectDocument={addProjectDocument}
          onSignDocument={signDocument}
          onAddBudgetItem={addBudgetItem}
          onAddExpense={addExpense}
          onAddSiteMedia={addSiteMedia}
          onGenerateMockReport={generateMockReport}
          onAddIssue={addIssue}
          onUpdateIssue={updateIssue}
          onDeleteIssue={deleteIssue}
          onAddCalendarEvent={addCalendarEvent}
          onUpdateCalendarEvent={updateCalendarEvent}
          onDeleteCalendarEvent={deleteCalendarEvent}
          onAddDeliveryRequest={addDeliveryRequest}
          onUpdateDeliveryRequest={updateDeliveryRequest}
          onUpdateComplianceChecklistItem={updateComplianceChecklistItem}

          allUsers={MOCK_USERS}
        />
      </main>
      <footer className="bg-slate-800 text-white text-center p-4">
        <p>&copy; {new Date().getFullYear()} מנהל בנייה חכם. כל הזכויות שמורות.</p>
      </footer>
      
      {isUserProfileModalOpen && currentUser && (
        <UserProfileModal
          user={currentUser}
          isOpen={isUserProfileModalOpen}
          onClose={() => setIsUserProfileModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;