
import React from 'react';
import { 
    UserRole, User, Project, Stage, Task, ChatThread, ChatMessage, AttendanceRecord, ProjectDocument, WorkHistoryEntry, 
    TaskStatus, TaskPriority, StageStatus, DocumentCategory, BudgetItem, Expense, SiteMedia, ProjectReport, ReportType, 
    Issue, IssueStatus, IssuePriority, CalendarEvent, EventType, DeliveryRequest, DeliveryStatus,
    StandardCategory, BuildingStandard, ChecklistItemStatus, ComplianceChecklistItem, ComplianceCheckSeverity, StageComplianceStatus, ChecklistStage,
    SignatureStatus
} from './types';
import { BuildingIcon, WrenchScrewdriverIcon, PencilSquareIcon, ClipboardDocumentListIcon, LightBulbIcon, PaintBrushIcon, HomeModernIcon, UsersIcon, ShieldCheckIcon, CameraIcon, ArchiveBoxIcon, ExclamationTriangleIcon, CalendarIcon, TruckIcon, MapIcon, BookOpenIcon, ClipboardDocumentCheckIcon } from './components/common/Icons';


export const USER_ROLES_OPTIONS = Object.values(UserRole).map(role => ({ value: role, label: role }));


const commonWorkHistory: WorkHistoryEntry[] = [
    { projectId: 'old_proj_1', projectName: 'בניין הפארק', role: 'מנהל עבודה זוטר', duration: '2019-2020', description: 'ניהול צוות קטן של פועלים.' },
    { projectId: 'old_proj_2', projectName: 'שיפוץ בית ספר השלום', role: 'פועל בניין בכיר', duration: '2018-2019', description: 'עבודות גמר וטיח.' },
];

export const MOCK_USERS: User[] = [
  { 
    id: 'user_pm_1', name: 'ישראל ישראלי', role: UserRole.PROJECT_MANAGER, 
    specialization: 'ניהול פרויקטים מורכבים', 
    contactPhoneNumber: '050-1234567', 
    availability: 'זמין',
    workHistory: [
        ...commonWorkHistory,
        { projectId: 'current_proj', projectName: 'מגדלי העתיד', role: 'מנהל פרויקט ראשי', duration: '2023-היום', description: 'אחראי על כלל היבטי הפרויקט.' }
    ],
    profilePictureUrl: 'https://randomuser.me/api/portraits/men/1.jpg'
  },
  { 
    id: 'user_architect_1', name: 'לאה לוי', role: UserRole.ARCHITECT,
    specialization: 'תכנון מבני מגורים יוקרתיים',
    contactPhoneNumber: '052-2345678',
    availability: 'זמין',
    profilePictureUrl: 'https://randomuser.me/api/portraits/women/2.jpg'
  },
  { 
    id: 'user_foreman_1', name: 'משה כהן', role: UserRole.FOREMAN,
    specialization: 'ניהול עבודות שלד וגמר',
    contactPhoneNumber: '053-3456789',
    availability: 'לא זמין',
    profilePictureUrl: 'https://randomuser.me/api/portraits/men/3.jpg'
  },
  { 
    id: 'user_client_1', name: 'דנה שוורץ', role: UserRole.CLIENT,
    contactPhoneNumber: '054-4567890',
    availability: 'זמין',
    profilePictureUrl: 'https://randomuser.me/api/portraits/women/4.jpg'
  },
  { 
    id: 'user_plumber_1', name: 'אביתר האינסטלטור', role: UserRole.PLUMBER,
    specialization: 'מערכות אינסטלציה מורכבות',
    contactPhoneNumber: '050-5678901',
    availability: 'בחופשה',
    profilePictureUrl: 'https://randomuser.me/api/portraits/men/5.jpg'
  },
  { 
    id: 'user_electrician_1', name: 'רותם החשמלאי', role: UserRole.ELECTRICIAN,
    specialization: 'מערכות חשמל חכם',
    contactPhoneNumber: '050-6789012',
    availability: 'זמין',
    profilePictureUrl: 'https://randomuser.me/api/portraits/men/6.jpg'
  },
  { id: 'user_construction_engineer_1', name: 'יובל מהנדס קונסטרוקציה', role: UserRole.ENGINEER, specialization: 'קונסטרוקציה', contactPhoneNumber: '050-1122333', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/7.jpg' },
  { id: 'user_mechanical_engineer_1', name: 'תמר מהנדסת מכונות', role: UserRole.ENGINEER, specialization: 'מכונות ומיזוג', contactPhoneNumber: '050-2233444', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/8.jpg' },
  { id: 'user_electrical_engineer_1', name: 'אורי מהנדס חשמל', role: UserRole.ENGINEER, specialization: 'חשמל ותקשורת', contactPhoneNumber: '050-3344555', availability: 'לא זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/9.jpg' },
  { id: 'user_safety_consultant_1', name: 'בני יועץ בטיחות', role: UserRole.SAFETY_CONSULTANT, specialization: 'תכנון בטיחותי', contactPhoneNumber: '050-4455666', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/10.jpg' },
  { id: 'user_supplier_1', name: 'חומרי בניין גדרה בע"מ', role: UserRole.SUPPLIER, specialization: 'אספקת חומרי גלם', contactPhoneNumber: '08-1234567', availability: 'זמין', profilePictureUrl: 'https://placehold.co/100x100/FFC107/FFFFFF?text=S' },
  { id: 'user_surveyor_1', name: 'מיכל מודדת', role: UserRole.SURVEYOR, specialization: 'מדידות מורכבות', contactPhoneNumber: '050-5566777', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/11.jpg' },
  { id: 'user_heavy_equipment_operator_1', name: 'דוד מפעיל צמ"ה', role: UserRole.HEAVY_EQUIPMENT_OPERATOR, specialization: 'חפירות', contactPhoneNumber: '050-1212121', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/12.jpg' },
  { id: 'user_infrastructure_technician_1', name: 'יוסי טכנאי תשתיות', role: UserRole.INFRASTRUCTURE_TECHNICIAN, specialization: 'חיבורי חשמל וביוב', contactPhoneNumber: '050-3434343', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/14.jpg' },
  { id: 'user_safety_inspector_1', name: 'שמואל מפקח בטיחות', role: UserRole.SAFETY_INSPECTOR, specialization: 'בדיקות אתר', contactPhoneNumber: '050-5656565', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/15.jpg' },
  { id: 'user_rebar_worker_1', name: 'אחמד ברזלן', role: UserRole.REBAR_WORKER, specialization: 'קשירת ברזל', contactPhoneNumber: '050-7878787', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/16.jpg' },
  { id: 'user_concrete_pump_operator_1', name: 'איציק מפעיל משאבה', role: UserRole.CONCRETE_PUMP_OPERATOR, specialization: 'משאבות בטון', contactPhoneNumber: '050-9090909', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/17.jpg' },
  { id: 'user_quality_control_tech_1', name: 'גלית בקרת איכות', role: UserRole.QUALITY_CONTROL_TECHNICIAN, specialization: 'בדיקות בטון', contactPhoneNumber: '050-1313131', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/18.jpg' },
  { id: 'user_formwork_carpenter_1', name: 'סמי נגר תבניות', role: UserRole.FORMWORK_CARPENTER, specialization: 'תבניות מורכבות', contactPhoneNumber: '050-2424242', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/19.jpg' },
  { id: 'user_crane_operator_1', name: 'מרינה מנופאי', role: UserRole.CRANE_OPERATOR, specialization: 'מנופי צריח', contactPhoneNumber: '050-3535353', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/20.jpg' },
  { id: 'user_certified_welder_1', name: 'ויקטור רתך', role: UserRole.CERTIFIED_WELDER, specialization: 'ריתוך קונסטרוקטיבי', contactPhoneNumber: '050-4646464', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/21.jpg' },
  { id: 'user_bricklayer_1', name: 'יעקב בנאי', role: UserRole.BRICKLAYER_MASON, specialization: 'קירות בלוקים', contactPhoneNumber: '050-5757575', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/22.jpg' },
  { id: 'user_plasterer_1', name: 'יונה טייח', role: UserRole.PLASTERER, specialization: 'טיח פנים וחוץ', contactPhoneNumber: '050-6868686', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/23.jpg' },
  { id: 'user_waterproofing_specialist_1', name: 'אילנה מומחית איטום', role: UserRole.WATERPROOFING_SPECIALIST, specialization: 'איטום גגות ומרתפים', contactPhoneNumber: '050-7979797', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/24.jpg' },
  { id: 'user_thermal_insulation_installer_1', name: 'רונן מתקין בידוד', role: UserRole.THERMAL_INSULATION_INSTALLER, specialization: 'בידוד תרמי', contactPhoneNumber: '050-9090101', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/25.jpg' },
  { id: 'user_scaffolding_installer_1', name: 'אדיר מתקין פיגומים', role: UserRole.SCAFFOLDING_INSTALLER, specialization: 'פיגומים מורכבים', contactPhoneNumber: '050-1232123', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/26.jpg' },
  { id: 'user_hvac_technician_1', name: 'קובי מיזוגן', role: UserRole.HVAC_TECHNICIAN, specialization: 'מערכות VRF', contactPhoneNumber: '050-3454321', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/27.jpg' },
  { id: 'user_gas_technician_1', name: 'ניסים טכנאי גז', role: UserRole.GAS_TECHNICIAN, specialization: 'מערכות גז מרכזיות', contactPhoneNumber: '050-5676543', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/28.jpg' },
  { id: 'user_elevator_technician_1', name: 'בוריס טכנאי מעליות', role: UserRole.ELEVATOR_TECHNICIAN, specialization: 'מעליות מהירות', contactPhoneNumber: '050-7898765', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/29.jpg' },
  { id: 'user_painter_1', name: 'זוהר צבעי', role: UserRole.PAINTER, specialization: 'צביעה דקורטיבית', contactPhoneNumber: '050-9010987', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/30.jpg' },
  { id: 'user_tiler_1', name: 'אלי רצף', role: UserRole.TILER, specialization: 'ריצוף באבן טבעית', contactPhoneNumber: '050-1212345', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/31.jpg' },
  { id: 'user_door_window_installer_1', name: 'רועי דלתן', role: UserRole.DOOR_WINDOW_INSTALLER, specialization: 'חלונות אלומיניום', contactPhoneNumber: '050-3434567', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: 'user_carpenter_1', name: 'שלמה נגר אמן', role: UserRole.CARPENTER, specialization: 'ארונות מטבח', contactPhoneNumber: '050-5656789', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/33.jpg' },
  { id: 'user_landscape_gardener_1', name: 'חווה גננית', role: UserRole.LANDSCAPE_GARDENER, specialization: 'גינות גג', contactPhoneNumber: '050-7878901', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/34.jpg' },
  { id: 'user_irrigation_installer_1', name: 'גידי מתקין השקיה', role: UserRole.IRRIGATION_SYSTEM_INSTALLER, specialization: 'מערכות ממוחשבות', contactPhoneNumber: '050-9090123', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/35.jpg' },
  { id: 'user_testing_engineer_1', name: 'ענת מהנדסת מבדקים', role: UserRole.TESTING_ENGINEER, specialization: 'מערכות מכאניות', contactPhoneNumber: '050-1234123', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/36.jpg' },
  { id: 'user_electrical_inspector_1', name: 'איגור חשמלאי בודק', role: UserRole.ELECTRICAL_INSPECTOR, specialization: 'מבני ציבור', contactPhoneNumber: '050-3456345', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/37.jpg' },
  { id: 'user_municipal_inspector_1', name: 'שושנה מפקחת עירונית', role: UserRole.MUNICIPAL_INSPECTOR, specialization: 'תקנות בנייה', contactPhoneNumber: '050-5678567', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/women/38.jpg' },
  { id: 'user_accessibility_consultant_1', name: 'אבי יועץ נגישות', role: UserRole.ACCESSIBILITY_CONSULTANT, specialization: 'נגישות מבנים', contactPhoneNumber: '050-7890789', availability: 'זמין', profilePictureUrl: 'https://randomuser.me/api/portraits/men/39.jpg' },
];

export const CONSTRUCTION_STAGES: Stage[] = [
  { 
    id: 'ocr_s1', name: 'שלב 1: תכנון והכנה', 
    description: 'תכנון כללי, חזיתות, פונקציונליות, חישובי יציבות, מערכות מיזוג, אינסטלציה, גז, חשמל, תקשורת, הערכת סיכונים, מדידות ותיאום גבולות.', 
    icon: React.createElement(PencilSquareIcon), 
    plannedStartDate: '2024-01-01', plannedEndDate: '2024-02-28', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_architect_1', 'user_construction_engineer_1', 'user_mechanical_engineer_1', 'user_electrical_engineer_1', 'user_safety_consultant_1', 'user_surveyor_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s2', name: 'שלב 2: הכנת האתר', 
    description: 'ניהול כללי ותיאום, הכנת הקרקע וחפירות, סימון נקודות הבנייה, הכנת חיבורי חשמל וביוב זמניים, וידוא עמידה בתקני בטיחות.', 
    icon: React.createElement(WrenchScrewdriverIcon), 
    plannedStartDate: '2024-03-01', plannedEndDate: '2024-03-31', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_pm_1', 'user_heavy_equipment_operator_1', 'user_surveyor_1', 'user_infrastructure_technician_1', 'user_safety_inspector_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s3', name: 'שלב 3: עבודות יסוד', 
    description: 'יציקת בטון ליסודות, הכנת זיון ברזל, שאיבת בטון, פיקוח על איכות הביצוע, בדיקת חוזק הבטון.', 
    icon: React.createElement(BuildingIcon), 
    plannedStartDate: '2024-04-01', plannedEndDate: '2024-04-30', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_construction_engineer_1', 'user_rebar_worker_1', 'user_concrete_pump_operator_1', 'user_quality_control_tech_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s4', name: 'שלב 4: עבודות שלד', 
    description: 'יציקת עמודים, קורות ותקרות, הרכבת זיון מורכב, הכנת תבניות לבטון, הרמת חומרים, ריתוך חיבורים (במידת הצורך), פיקוח שוטף.', 
    icon: React.createElement(HomeModernIcon), 
    plannedStartDate: '2024-05-01', plannedEndDate: '2024-07-31', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_construction_engineer_1', 'user_rebar_worker_1', 'user_formwork_carpenter_1', 'user_crane_operator_1', 'user_certified_welder_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s5', name: 'שלב 5: עבודות קירות חוץ', 
    description: 'בניית קירות בלוק/לבנה, ביצוע טיח חוץ ופנים גס, איטום קירות חוץ, התקנת בידוד חום, הקמת פיגומים.', 
    icon: React.createElement(PaintBrushIcon), 
    plannedStartDate: '2024-08-01', plannedEndDate: '2024-08-31', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_bricklayer_1', 'user_plasterer_1', 'user_waterproofing_specialist_1', 'user_thermal_insulation_installer_1', 'user_scaffolding_installer_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s6', name: 'שלב 6: עבודות קומה גמר (מערכות)', 
    description: 'פריסת כבלים ולוחות חשמל, התקנת צנרת מים וביוב, התקנת מערכת מיזוג אוויר, התקנת צנרת גז טבעי, התקנת פיר ומעלית.', 
    icon: React.createElement(LightBulbIcon), 
    plannedStartDate: '2024-09-01', plannedEndDate: '2024-10-31', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_electrician_1', 'user_plumber_1', 'user_hvac_technician_1', 'user_gas_technician_1', 'user_elevator_technician_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s7', name: 'שלב 7: עבודות גמר פנים', 
    description: 'ביצוע טיח גמר פנימי, צביעת קירות ותקרות, התקנת ריצוף וחיפוי, התקנת דלתות וחלונות, ביצוע נגרות מותאמת וארונות, התקנת גופי תאורה ושקעים.', 
    icon: React.createElement(PaintBrushIcon), 
    plannedStartDate: '2024-11-01', plannedEndDate: '2024-12-31', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_plasterer_1', 'user_painter_1', 'user_tiler_1', 'user_door_window_installer_1', 'user_carpenter_1', 'user_electrician_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s8', name: 'שלב 8: עבודות נוף וסביבה', 
    description: 'סלילת כביש גישה וחניות, עיצוב והתקנת נטיעות, מערכת השקיה אוטומטית, תאורת חוץ ועמודי תאורה.', 
    icon: React.createElement(MapIcon), 
    plannedStartDate: '2025-01-01', plannedEndDate: '2025-01-31', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_pm_1', 'user_landscape_gardener_1', 'user_irrigation_installer_1', 'user_electrician_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
  { 
    id: 'ocr_s9', name: 'שלב 9: בדיקות סופיות ואישורים', 
    description: 'בדיקת תקינות מערכות מכניות, בדיקת בטיחות מערכות חשמל, אישור עמידה בתקנות הבנייה, בדיקת עמידה בתקני נגישות, מסירת הפרויקט המושלם.', 
    icon: React.createElement(ClipboardDocumentCheckIcon), 
    plannedStartDate: '2025-02-01', plannedEndDate: '2025-02-28', status: StageStatus.NOT_STARTED, 
    assignedUserIds: ['user_testing_engineer_1', 'user_electrical_inspector_1', 'user_municipal_inspector_1', 'user_accessibility_consultant_1', 'user_pm_1'], 
    complianceStatus: 'NotChecked', complianceSummary: 'לא נבדק' 
  },
];


export const MOCK_PROJECT: Project = {
  id: 'proj_123_xyz',
  name: 'פרויקט מגדלי פארק צמרת',
  address: 'רחוב הפנינים 12, תל אביב',
  currentStageId: CONSTRUCTION_STAGES[0].id, 
  stages: CONSTRUCTION_STAGES.map((stage, index) => ({
    ...stage,
    status: index === 0 ? StageStatus.IN_PROGRESS : StageStatus.NOT_STARTED,
    actualStartDate: index === 0 ? stage.plannedStartDate : undefined,
  })),
  startDate: '2024-01-01',
  estimatedCompletionDate: '2025-02-28',
};

export const AUTHORIZED_ROLES_TO_UPDATE_STAGE: UserRole[] = [
  UserRole.PROJECT_MANAGER,
  UserRole.FOREMAN,
  UserRole.ARCHITECT, 
];

export const AUTHORIZED_ROLES_TO_MANAGE_COMPLIANCE: UserRole[] = [
  UserRole.PROJECT_MANAGER,
  UserRole.FOREMAN,
  UserRole.ENGINEER,
  UserRole.SAFETY_CONSULTANT,
  UserRole.QUALITY_CONTROL_TECHNICIAN,
  UserRole.SAFETY_INSPECTOR,
  UserRole.TESTING_ENGINEER,
  UserRole.ELECTRICAL_INSPECTOR,
  UserRole.MUNICIPAL_INSPECTOR,
  UserRole.ACCESSIBILITY_CONSULTANT,
];

export const MOCK_TASKS: Task[] = [
  { id: 'task_1', projectId: MOCK_PROJECT.id, stageId: 'ocr_s1', title: 'אישור תוכניות אדריכליות בעירייה', description: 'להגיש את כל המסמכים הנדרשים ולקבל חתימה.', assignedToUserId: 'user_architect_1', createdByUserId: 'user_pm_1', dueDate: '2024-01-15', status: TaskStatus.COMPLETED, priority: TaskPriority.HIGH, createdAt: '2024-01-02T10:00:00Z', actualEndDate: '2024-01-14T10:00:00Z' },
  { id: 'task_2', projectId: MOCK_PROJECT.id, stageId: 'ocr_s2', title: 'הזמנת ציוד חפירה', assignedToUserId: 'user_foreman_1', createdByUserId: 'user_pm_1', dueDate: '2024-03-05', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.HIGH, createdAt: '2024-02-20T14:00:00Z' },
];

export const MOCK_CHAT_THREADS: ChatThread[] = [
  { id: 'thread_1', name: 'דיון תכנון שלב 1', projectInvolved: MOCK_PROJECT.id, participantIds: ['user_pm_1', 'user_architect_1', 'user_construction_engineer_1'], isGroupChat: true, messages: [
    { id: 'msg_1_1', threadId: 'thread_1', senderId: 'user_pm_1', senderName: MOCK_USERS.find(u=>u.id==='user_pm_1')!.name, text: 'האם יש עדכונים לגבי תוכניות חשמל?', timestamp: '2024-02-27T10:30:00Z' },
    { id: 'msg_1_2', threadId: 'thread_1', senderId: 'user_electrical_engineer_1', senderName: MOCK_USERS.find(u=>u.id==='user_electrical_engineer_1')!.name, text: 'כן, שולח לך את התוכנית המעודכנת במייל.', timestamp: '2024-02-27T10:35:00Z' },
  ], lastMessageAt: '2024-02-27T10:35:00Z', unreadCount: 1 },
];

export const MOCK_ATTENDANCE_RECORDS: AttendanceRecord[] = [
  { id: 'att_1', userId: 'user_pm_1', date: '2024-03-03', checkInTime: '2024-03-03T08:00:00Z', checkOutTime: '2024-03-03T17:05:00Z', hoursWorked: 9.08 },
];

export const MOCK_PROJECT_DOCUMENTS: ProjectDocument[] = [
  { id: 'doc_1', projectId: MOCK_PROJECT.id, name: 'היתר בנייה סופי', description: 'היתר רשמי מהעירייה', uploadedByUserId: 'user_pm_1', uploadDate: '2024-02-15T11:00:00Z', fileUrl: '/docs/permit.pdf', fileName: 'permit.pdf', fileSize: 1200000, category: DocumentCategory.PERMITS, requiredSignatures: [
    { userId: 'user_pm_1', userName: MOCK_USERS.find(u=>u.id==='user_pm_1')!.name, status: SignatureStatus.SIGNED, signedAt: '2024-02-16T10:00:00Z', roleAtSigning: UserRole.PROJECT_MANAGER},
    { userId: 'user_client_1', userName: MOCK_USERS.find(u=>u.id==='user_client_1')!.name, status: SignatureStatus.PENDING }
  ], status: 'חתום חלקית', version: '1.0' },
];

export const MOCK_BUDGET_ITEMS: BudgetItem[] = [
  { id: 'budget_1', projectId: MOCK_PROJECT.id, name: 'עלות חומרי שלד (שלב 4)', category: 'חומרים', budgetedAmount: 500000 },
];

export const MOCK_EXPENSES: Expense[] = [
  { id: 'exp_1', projectId: MOCK_PROJECT.id, budgetItemId: 'budget_1', description: 'תשלום ראשון לספק בטון', amount: 50000, date: '2024-03-02', supplierName: 'בטון ישראל', category: 'הוצאה כללית', paidByUserId: 'user_pm_1' },
];

export const MOCK_SITE_MEDIA: SiteMedia[] = [
  { id: 'media_1', projectId: MOCK_PROJECT.id, uploadedByUserId: 'user_foreman_1', uploadDate: '2024-03-01T10:00:00Z', fileUrl: 'https://placehold.co/600x400/E2E8F0/AAAAAA?text=Site+Photo+1', fileName: 'site_photo_1.jpg', fileType: 'image', mimeType: 'image/jpeg', caption: 'תחילת עבודות גידור (שלב 2)', locationDescription: 'גבול מזרחי של האתר' },
];

export const MOCK_PROJECT_REPORTS: ProjectReport[] = [
  { id: 'report_1', projectId: MOCK_PROJECT.id, generatedByUserId: 'user_pm_1', reportType: 'שבועי', generatedAt: '2024-02-28T17:00:00Z', title: 'דוח התקדמות שבועי - שלב 1', content: 'השלמת תכנון ראשוני, ממתינים לאישורים סופיים.', coveredPeriodStart: '2024-02-22T00:00:00Z', coveredPeriodEnd: '2024-02-28T23:59:59Z', relatedStageId: 'ocr_s1' },
];

export const MOCK_ISSUES: Issue[] = [
  { id: 'issue_1', projectId: MOCK_PROJECT.id, title: 'חסר אישור כיבוי אש לתוכנית חשמל (שלב 1)', description: 'יש להשלים את אישור כיבוי האש לפני הגשה סופית.', reportedByUserId: 'user_pm_1', reportedAt: '2024-02-26T14:00:00Z', assignedToUserId: 'user_electrical_engineer_1', status: IssueStatus.IN_PROGRESS, priority: IssuePriority.HIGH, stageId: 'ocr_s1' },
];

export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 'event_1', projectId: MOCK_PROJECT.id, title: 'פגישת תיאום קונסטרוקציה (שלב 1)', startTime: '2024-03-05T10:00:00Z', endTime: '2024-03-05T11:30:00Z', location: 'משרדי הפרויקט, חדר ישיבות A', eventType: EventType.MEETING, participantUserIds: ['user_pm_1', 'user_architect_1', 'user_construction_engineer_1'], createdByUserId: 'user_pm_1' },
];

export const MOCK_DELIVERY_REQUESTS: DeliveryRequest[] = [
  { id: 'del_req_1', projectId: MOCK_PROJECT.id, materialName: 'בטון B300 (ליסודות שלב 3)', quantity: 20, unit: 'מ"ק', supplierNameOrId: 'user_supplier_1', requestedDeliveryDate: '2024-04-05', status: DeliveryStatus.REQUEST_SENT, createdByUseriD: 'user_pm_1' },
];

export const MOCK_BUILDING_STANDARDS: BuildingStandard[] = [
  { id: 'std_gen_compliance', name: 'עמידה בתקנים ישראליים ותקנות בנייה', category: StandardCategory.GENERAL, description: 'וידוא עמידה בכל התקנים הישראליים הרלוונטיים לשלב הבנייה ובתקנות הבנייה המקומיות.', linkToSource: '#', version: 'עדכני' },
  { id: 'std_eng_supervision', name: 'פיקוח הנדסי', category: StandardCategory.QUALITY, description: 'קיום פיקוח הנדסי צמוד ומתועד לאורך כל שלבי הביצוע הקריטיים.', linkToSource: '#'},
  
  // שלב 1: תכנון והכנה
  { id: 'TI_414', name: 'ת"י 414 – שרטוטים אדריכליים', reference: 'ת"י 414', category: StandardCategory.PLANNING_PERMITS, description: 'דרישות לשרטוטים אדריכליים בבנייה.' },
  { id: 'TI_946', name: 'ת"י 946 – תכנון קונסטרוקציות בטון', reference: 'ת"י 946', category: StandardCategory.FRAMEWORK_SKELETON, description: 'כללים לתכנון קונסטרוקציות מבטון מזוין ולא מזוין.' },
  { id: 'TI_1045', name: 'ת"י 1045 – מערכות מיזוג אוויר', reference: 'ת"י 1045', category: StandardCategory.ENERGY_SAVING, description: 'דרישות למערכות מיזוג אוויר בבניינים.' }, // Could also be Mechanical Systems
  { id: 'TI_1175', name: 'ת"י 1175 – תכנון מערכות חשמל בבניינים', reference: 'ת"י 1175', category: StandardCategory.PLANNING_PERMITS, description: 'דרישות לתכנון והתקנה של מערכות חשמל במתח נמוך.' }, // Could also be Electrical Systems
  { id: 'TI_1918_fire', name: 'ת"י 1918 – בטיחות אש בבניינים', reference: 'ת"י 1918', category: StandardCategory.SAFETY, description: 'דרישות בטיחות אש בבניינים.' },
  { id: 'TI_1756', name: 'ת"י 1756 – מיפוי וקדסטר', reference: 'ת"י 1756', category: StandardCategory.SITE_PREPARATION, description: 'דרישות למיפוי קדסטרלי.' },

  // שלב 2: הכנת האתר
  { id: 'TI_1225', name: 'ת"י 1225 – גידור אתרי בנייה', reference: 'ת"י 1225', category: StandardCategory.SAFETY, description: 'דרישות לגידור והגנה באתרי בנייה.' },
  { id: 'TI_4399', name: 'ת"י 4399 – עבודה בטוחה באתרי בנייה', reference: 'ת"י 4399', category: StandardCategory.SAFETY, description: 'עקרונות ודרישות לבטיחות בעבודה באתרי בנייה.' },
  { id: 'TI_529', name: 'ת"י 529 – חיבורי חשמל זמניים לאתרי בנייה', reference: 'ת"י 529', category: StandardCategory.SAFETY, description: 'דרישות לחיבורי חשמל זמניים באתרי בנייה.' },
  { id: 'TI_822', name: 'ת"י 822 – בטיחות בעבודות עפר', reference: 'ת"י 822', category: StandardCategory.SAFETY, description: 'דרישות בטיחות לביצוע עבודות עפר.' },

  // שלב 3: עבודות יסוד
  { id: 'TI_118', name: 'ת"י 118 – בטון מוכן', reference: 'ת"י 118', category: StandardCategory.CONCRETE_CASTING, description: 'דרישות לבטון מוכן המיוצר במפעל.' },
  { id: 'TI_4466_soil', name: 'ת"י 4466 – קידוח ובדיקת קרקע', reference: 'ת"י 4466', category: StandardCategory.FOUNDATIONS, description: 'שיטות לקידוח קרקע ובדיקות באתר.' }, // Renamed from TI_4466
  { id: 'TI_466_rebar', name: 'ת"י 466 – פלדה לזיון בטון', reference: 'ת"י 466', category: StandardCategory.FRAMEWORK_SKELETON, description: 'דרישות למוטות ורשתות פלדה לזיון בטון.' }, // Renamed from TI_466
  { id: 'TI_1923', name: 'ת"י 1923 – עמידות מבנים ברעידות אדמה: תכן מבני בטון', reference: 'ת"י 1923', category: StandardCategory.FRAMEWORK_SKELETON, description: 'דרישות לתכנון מבני בטון לעמידות בפני רעידות אדמה.' }, // Adjusted name slightly

  // שלב 4: עבודות שלד
  { id: 'TI_1556', name: 'ת"י 1556 – בטון מזוין – דרישות ביצוע', reference: 'ת"י 1556', category: StandardCategory.FRAMEWORK_SKELETON, description: 'דרישות לביצוע עבודות בטון מזוין באתר.' },
  // TI_466 already defined
  // TI_1918 already defined (as TI_1918_fire), assuming it covers general fire safety for structure
  { id: 'TI_413', name: 'ת"י 413 – עומסים אופייניים במבנים', reference: 'ת"י 413', category: StandardCategory.FRAMEWORK_SKELETON, description: 'עומסים שיש להביא בחשבון בתכנון מבנים.' },

  // שלב 5: עבודות קירות חוץ (was ביקורות חוץ - assumed typo for קירות חוץ)
  { id: 'TI_1044_ext_plaster', name: 'ת"י 1044 – טיח: טיח חוץ', reference: 'ת"י 1044', category: StandardCategory.EXTERIOR_WALLS, description: 'דרישות לטיח חוץ.' }, // Made specific for exterior
  { id: 'TI_1752', name: 'ת"י 1752 – איטום מבנים', reference: 'ת"י 1752', category: StandardCategory.EXTERIOR_WALLS, description: 'דרישות למערכות איטום במבנים (כולל קירות חוץ).' },
  { id: 'TI_1040', name: 'ת"י 1040 – בלוקים לבנייה', reference: 'ת"י 1040', category: StandardCategory.EXTERIOR_WALLS, description: 'דרישות לבלוקי בטון לבנייה.' },
  { id: 'TI_5282', name: 'ת"י 5282 – בידוד תרמי במבנים', reference: 'ת"י 5282', category: StandardCategory.ENERGY_SAVING, description: 'דרישות לבידוד תרמי של מעטפת הבניין.' },

  // שלב 6: עבודות קומה גמר (מערכות)
  { id: 'TI_4001', name: 'ת"י 4001 – התקנת מערכות חשמל בדירות מגורים', reference: 'ת"י 4001', category: StandardCategory.FLOOR_FINISHING_SYSTEMS, description: 'דרישות להתקנת מערכות חשמל בדירות מגורים.' },
  { id: 'TI_1205', name: 'ת"י 1205 – מערכות מים וביוב בבניינים', reference: 'ת"י 1205', category: StandardCategory.FLOOR_FINISHING_SYSTEMS, description: 'דרישות למערכות אספקת מים וסילוק שפכים בבניינים.' },
  { id: 'TI_1581', name: 'ת"י 1581 – התקנת מערכות גז טבעי', reference: 'ת"י 1581', category: StandardCategory.FLOOR_FINISHING_SYSTEMS, description: 'דרישות להתקנת מערכות גז טבעי בבניינים.' },
  { id: 'TI_1221', name: 'ת"י 1221 – מעליות ומעלונים', reference: 'ת"י 1221', category: StandardCategory.FLOOR_FINISHING_SYSTEMS, description: 'דרישות בטיחות למעליות ומעלונים.' },

  // שלב 7: עבודות גמר פנים
  { id: 'TI_1920', name: 'ת"י 1920 – עבודות צבע', reference: 'ת"י 1920', category: StandardCategory.INTERIOR_FINISHES, description: 'דרישות לביצוע עבודות צבע בבניינים.' },
  { id: 'TI_2378', name: 'ת"י 2378 – עבודות ריצוף וחיפוי', reference: 'ת"י 2378', category: StandardCategory.INTERIOR_FINISHES, description: 'דרישות לביצוע עבודות ריצוף וחיפוי.' },
  { id: 'TI_1044_int_plaster', name: 'ת"י 1044 – טיח: טיח פנים', reference: 'ת"י 1044', category: StandardCategory.INTERIOR_FINISHES, description: 'דרישות לטיח פנים.' }, // Made specific for interior
  { id: 'TI_1068', name: 'ת"י 1068 – דלתות וחלונות – דרישות בטיחות', reference: 'ת"י 1068', category: StandardCategory.INTERIOR_FINISHES, description: 'דרישות בטיחות לדלתות וחלונות.' },
  { id: 'TI_5281', name: 'ת"י 5281 – בנייה ירוקה (רשות)', reference: 'ת"י 5281', category: StandardCategory.ENERGY_SAVING, description: 'דרישות והנחיות לבנייה בת קיימא (בנייה ירוקה).' },

  // שלב 8: עבודות נוף וסביבה
  { id: 'TI_5438', name: 'ת"י 5438 – מערכות השקיה', reference: 'ת"י 5438', category: StandardCategory.LANDSCAPING, description: 'דרישות למערכות השקיה.' },
  { id: 'TI_13201', name: 'ת"י 13201 – תאורת חוץ', reference: 'ת"י 13201', category: StandardCategory.LANDSCAPING, description: 'דרישות לתכנון וביצוע מערכות תאורת חוץ.' },
  { id: 'TI_10001', name: 'ת"י 10001 – דרישות תשתית חוץ', reference: 'ת"י 10001', category: StandardCategory.LANDSCAPING, description: 'דרישות כלליות לתשתיות חוץ באתרי בנייה.' },
  { id: 'TI_1349', name: 'ת"י 1349 – תכנון וסלילת דרכים', reference: 'ת"י 1349', category: StandardCategory.LANDSCAPING, description: 'דרישות לתכנון וסלילת כבישים ודרכים.' },

  // שלב 9: בדיקות סופיות ואישורים
  { id: 'TI_1525', name: 'ת"י 1525 – בדיקות מתקני חשמל במתח נמוך', reference: 'ת"י 1525', category: StandardCategory.FINAL_INSPECTIONS, description: 'דרישות לביצוע בדיקות למתקני חשמל במתח נמוך.' },
  // TI_1918 already defined (as TI_1918_fire)
  { id: 'TI_19150', name: 'ת"י 19150 – נגישות מבנים, תשתיות וסביבה בנויה', reference: 'ת"י 19150', category: StandardCategory.ACCESSIBILITY, description: 'דרישות נגישות למבנים, תשתיות וסביבה בנויה.' },
  { id: 'TI_209', name: 'ת"י 209 – בדיקות לחץ בצנרת מים', reference: 'ת"י 209', category: StandardCategory.FINAL_INSPECTIONS, description: 'דרישות לביצוע בדיקות לחץ בצנרת מים.' },
  { id: 'std_permit_final', name: 'תקנות התכנון והבנייה (אכיפה), כולל דרישות רישוי וטופס 4', category: StandardCategory.DOCUMENTATION, description: 'עמידה בכל דרישות הרגולציה לקבלת אישור אכלוס (טופס 4).', reference: 'תקנות התכנון והבנייה' },
];


const createComplianceItemsForStage = (stageId: string, standardIds: string[], orderOffset: number = 0): ComplianceChecklistItem[] => {
    return standardIds.map((stdId, index) => {
        const standard = MOCK_BUILDING_STANDARDS.find(s => s.id === stdId);
        if (!standard) {
            console.warn(`Standard with ID ${stdId} not found for stage ${stageId}`);
            return null; 
        }
        return {
            id: `chk_${stageId}_${stdId.replace('TI_','')}`,
            stageId: stageId,
            standardId: stdId,
            title: standard.name,
            category: standard.category,
            status: ChecklistItemStatus.PENDING,
            order: orderOffset + index + 1,
            isMandatoryForCompletion: true,
            description: `וידוא עמידה בדרישות ${standard.reference || standard.name}.`
        };
    }).filter(item => item !== null) as ComplianceChecklistItem[];
};

export const MOCK_COMPLIANCE_CHECKLIST_ITEMS: ComplianceChecklistItem[] = [
    ...createComplianceItemsForStage('ocr_s1', ['TI_414', 'TI_946', 'TI_1045', 'TI_1175', 'TI_1918_fire', 'TI_1756']),
    ...createComplianceItemsForStage('ocr_s2', ['TI_1225', 'TI_4399', 'TI_529', 'TI_822']),
    ...createComplianceItemsForStage('ocr_s3', ['TI_118', 'TI_4466_soil', 'TI_466_rebar', 'TI_1923']),
    ...createComplianceItemsForStage('ocr_s4', ['TI_1556', 'TI_466_rebar', 'TI_1918_fire', 'TI_413']), // TI_466 and TI_1918 are repeated in spec, using existing def
    ...createComplianceItemsForStage('ocr_s5', ['TI_1044_ext_plaster', 'TI_1752', 'TI_1040', 'TI_5282']),
    ...createComplianceItemsForStage('ocr_s6', ['TI_4001', 'TI_1205', 'TI_1581', 'TI_1221']),
    ...createComplianceItemsForStage('ocr_s7', ['TI_1920', 'TI_2378', 'TI_1044_int_plaster', 'TI_1068', 'TI_5281']),
    ...createComplianceItemsForStage('ocr_s8', ['TI_5438', 'TI_13201', 'TI_10001', 'TI_1349']),
    ...createComplianceItemsForStage('ocr_s9', ['TI_1525', 'TI_1918_fire', 'TI_19150', 'TI_209', 'std_permit_final']), // TI_1918_fire repeated

    // Generic compliance checks (can be kept or removed if specific ones are enough)
    // { id: 'chk_s1_gen_comp', stageId: 'ocr_s1', category: StandardCategory.GENERAL, title: 'וידוא עמידה כללית בתקנים ישראליים ותקנות בנייה מקומיות לשלב התכנון', status: ChecklistItemStatus.PENDING, order: 100, isMandatoryForCompletion: true, standardId: 'std_gen_compliance'},
    // ... more generic checks for other stages if needed.
];


// Enum to Options for Select elements
export const STAGE_STATUS_OPTIONS = Object.values(StageStatus).map(s => ({value: s, label: s}));
export const TASK_STATUS_OPTIONS = Object.values(TaskStatus).map(s => ({value: s, label: s}));
export const TASK_PRIORITY_OPTIONS = Object.values(TaskPriority).map(s => ({value: s, label: s}));
export const DOCUMENT_CATEGORIES: DocumentCategory[] = Object.values(DocumentCategory);
export const DOCUMENT_CATEGORY_OPTIONS = Object.values(DocumentCategory).map(s => ({value: s, label: s}));
export const ISSUE_STATUS_OPTIONS = Object.values(IssueStatus).map(s => ({value: s, label: s}));
export const ISSUE_PRIORITY_OPTIONS = Object.values(IssuePriority).map(s => ({value: s, label: s}));
export const EVENT_TYPE_OPTIONS = Object.values(EventType).map(s => ({value: s, label: s}));
export const DELIVERY_STATUS_OPTIONS = Object.values(DeliveryStatus).map(s => ({value: s, label: s}));

export const STANDARD_CATEGORIES_OPTIONS = Object.values(StandardCategory).map(s => ({value: s, label: s}));
export const CHECKLIST_ITEM_STATUS_OPTIONS = Object.values(ChecklistItemStatus).map(s => ({value: s, label: s}));
export const COMPLIANCE_CHECK_SEVERITY_OPTIONS = Object.values(ComplianceCheckSeverity).map(s => ({value: s, label: s}));

export const CHECKLIST_STAGES_OPTIONS: ChecklistStage[] = [
    { id: 'all', name: 'כל השלבים' },
    ...CONSTRUCTION_STAGES.map(stage => ({ id: stage.id, name: stage.name, icon: stage.icon }))
];
