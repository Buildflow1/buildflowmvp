import React from 'react';

export enum UserRole {
  PROJECT_MANAGER = "מנהל פרויקט",
  ARCHITECT = "אדריכל",
  ENGINEER = "מהנדס", // General Engineer, specialization will define type (Construction, Mechanical, Electrical)
  FOREMAN = "מנהל עבודה",
  CONTRACTOR = "קבלן", // General contractor
  SUPPLIER = "ספק",
  CLIENT = "לקוח",
  ELECTRICIAN = "חשמלאי", // Execution role
  PLUMBER = "אינסטלטור",
  CONSTRUCTION_WORKER = "פועל בניין",

  // New roles from OCR
  SAFETY_CONSULTANT = "יועץ בטיחות",
  SURVEYOR = "מודד מוסמך",
  HEAVY_EQUIPMENT_OPERATOR = "מפעיל כלי חפירה",
  INFRASTRUCTURE_TECHNICIAN = "טכנאי תשתיות",
  SAFETY_INSPECTOR = "מפקח בטיחות", // Distinct from consultant
  REBAR_WORKER = "ברזלן",
  CONCRETE_PUMP_OPERATOR = "מפעיל משאבת בטון",
  QUALITY_CONTROL_TECHNICIAN = "טכנאי בקרת איכות",
  FORMWORK_CARPENTER = "נגר תבניות",
  CRANE_OPERATOR = "מפעיל מנוף",
  CERTIFIED_WELDER = "רתך מוסמך",
  BRICKLAYER_MASON = "בנאי", // For 'בניית קירות בלוק/לבנה'
  PLASTERER = "טייח", // For 'ביצוע טיח חוץ ופנים גס' and 'טייח גמר'
  WATERPROOFING_SPECIALIST = "מומחה איטום",
  THERMAL_INSULATION_INSTALLER = "מתקין בידוד תרמי",
  SCAFFOLDING_INSTALLER = "מתקין פיגומים",
  HVAC_TECHNICIAN = "טכנאי מיזוג אוויר", // 'מיזוגן'
  GAS_TECHNICIAN = "טכנאי גז", // 'גזן מוסמך'
  ELEVATOR_TECHNICIAN = "טכנאי מעליות",
  PAINTER = "צבע",
  TILER = "רצפן",
  DOOR_WINDOW_INSTALLER = "מתקין דלתות וחלונות", // 'דלתן'
  CARPENTER = "נגר", // For 'ביצוע נגרות מותאמת וארונות'
  LANDSCAPE_GARDENER = "גנן נוף",
  IRRIGATION_SYSTEM_INSTALLER = "מתקין מערכות השקיה",
  TESTING_ENGINEER = "מהנדס מבדק", // For 'בדיקת תקינות מערכות מכניות'
  ELECTRICAL_INSPECTOR = "חשמלאי בודק", // For 'בדיקת בטיחות מערכות חשמל'
  MUNICIPAL_INSPECTOR = "מפקח עירוני",
  ACCESSIBILITY_CONSULTANT = "יועץ נגישות",
}

export interface WorkHistoryEntry {
  projectId: string;
  projectName: string;
  role: string; // Can be a string representation of UserRole or a more specific title
  duration: string; // e.g., "2020-2022"
  description?: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  specialization?: string; // e.g., "קונסטרוקציה", "מערכות אינסטלציה", "חשמל חכם"
  contactPhoneNumber?: string;
  availability?: 'זמין' | 'לא זמין' | 'בחופשה';
  workHistory?: WorkHistoryEntry[];
  profilePictureUrl?: string; // Optional
}

export enum StageStatus {
  NOT_STARTED = "טרם התחיל",
  IN_PROGRESS = "בתהליך",
  COMPLETED = "הושלם",
  DELAYED = "מעוכב",
  PENDING_REVIEW = "בבדיקה"
}

// --- Building Standards & Compliance ---
export enum StandardCategory {
  SAFETY = "בטיחות",
  QUALITY = "איכות",
  ACCESSIBILITY = "נגישות",
  ENVIRONMENT = "איכות סביבה",
  ENERGY_SAVING = "חיסכון אנרגיה",
  GENERAL = "כללי",
  PLANNING_PERMITS = "תכנון ורישוי", // שלב 1
  SITE_PREPARATION = "הכנת אתר", // שלב 2
  EXCAVATION = "חפירות", // חלק משלב 2
  FOUNDATIONS = "עבודות יסוד", // שלב 3
  CONCRETE_CASTING = "יציקת בטון", // חלק משלב 3 ו-4
  FRAMEWORK_SKELETON = "עבודות שלד", // שלב 4
  EXTERIOR_WALLS = "עבודות קירות חוץ", // שלב 5
  FLOOR_FINISHING_SYSTEMS = "עבודות קומה גמר", // שלב 6 (מערכות)
  INTERIOR_FINISHES = "עבודות גמר פנים", // שלב 7
  LANDSCAPING = "עבודות נוף וסביבה", // שלב 8
  FINAL_INSPECTIONS = "בדיקות סופיות ואישורים", // שלב 9
  DOCUMENTATION = "תיעוד ומסמכים",
}

export interface BuildingStandard {
  id: string;
  name: string;
  category: StandardCategory;
  reference?: string; // e.g., "תק"י 118", "חוק התכנון והבנייה סעיף X"
  description: string;
  linkToSource?: string; // URL to the official standard document
  version?: string; // e.g., "2023 Edition"
  lastReviewed?: string; // ISO date string
}

export enum ChecklistItemStatus {
  PASS = "עמד בתקן",
  FAIL = "לא עמד בתקן",
  NOT_APPLICABLE = "לא רלוונטי",
  PENDING = "צריך בדיקה" // Changed from "צריך בדיקה נוספת" for clarity
}

export enum ComplianceCheckSeverity {
  CRITICAL = "קריטי",
  IMPORTANT = "חשוב",
  RECOMMENDATION = "המלצה"
}

export interface ComplianceChecklistItem {
  id: string;
  standardId?: string; // Optional link to a specific standard
  customStandardName?: string; // If not linked to a predefined standard
  stageId: string; // Link to project stage
  category: string; // e.g., "חפירות", "יציקת בטון", "בדיקת אישורים"
  title: string; // The specific requirement/check title or question
  description?: string;
  status: ChecklistItemStatus;
  severity?: ComplianceCheckSeverity; // Only relevant if status is FAIL
  notes?: string;
  evidencePhotoUrls?: string[];
  photoCaptions?: { [photoUrl: string]: string };
  checkedByUserId?: string;
  checkedAt?: string; // ISO date string
  correctiveActionPlan?: string;
  resolvedAt?: string; // ISO date string
  order: number;
  isMandatoryForCompletion?: boolean; // New field
}

export type StageComplianceStatus = 
  | 'Compliant' // All mandatory checks passed
  | 'NonCompliantCritical' // At least one critical check failed
  | 'NonCompliantImportant' // At least one important check failed (no critical)
  | 'PendingChecks' // Some checks are still pending
  | 'NotChecked'; // No checks performed or all N/A without passes

// --- End Building Standards & Compliance ---


export interface Stage {
  id: string;
  name: string;
  description: string;
  icon?: React.ReactNode;
  plannedStartDate: string; // ISO date string
  plannedEndDate: string; // ISO date string
  actualStartDate?: string; // ISO date string
  actualEndDate?: string; // ISO date string
  status: StageStatus;
  delayReason?: string;
  assignedUserIds?: string[]; // Array of User IDs
  complianceStatus?: StageComplianceStatus;
  complianceSummary?: string;
}

export interface ChecklistStage {
    id: string;
    name: string;
    icon?: React.ReactNode;
}


export interface Project {
  id: string;
  name: string;
  address: string;
  currentStageId: string;
  stages: Stage[];
  startDate: string; // ISO date string
  estimatedCompletionDate: string; // ISO date string
  projectType?: string; // סוג פרויקט: מגורים, מסחרי, תעשייתי, ציבורי, תשתיות
  projectSize?: number; // גודל במ"ר
  projectBudget?: number; // תקציב בש"ח
}

// Task Management
export enum TaskStatus {
  NEW = 'משימה חדשה',
  IN_PROGRESS = 'בתהליך',
  PENDING_REVIEW = 'להעברה לבדיקה',
  COMPLETED = 'הושלם',
  REJECTED = 'נדחה',
}
export enum TaskPriority {
  LOW = 'נמוכה',
  MEDIUM = 'בינונית',
  HIGH = 'גבוהה',
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignedToUserId?: string;
  createdByUserId: string;
  projectId: string;
  stageId?: string;
  plannedStartDate?: string;
  dueDate?: string;
  durationDays?: number;
  status: TaskStatus;
  priority: TaskPriority;
  dependencies?: string[];
  createdAt: string;
  updatedAt?: string;
  actualStartDate?: string;
  actualEndDate?: string;
}

// Chat
export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isRead?: boolean;
}

export interface ChatThread {
  id: string;
  name: string;
  participantIds: string[];
  messages: ChatMessage[];
  lastMessageAt?: string;
  isGroupChat: boolean;
  projectInvolved?: string;
  unreadCount?: number;
}

// Attendance Tracking
export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  checkInTime?: string;
  checkOutTime?: string;
  notes?: string;
  hoursWorked?: number;
}

// Digital Signatures & Documents
export enum DocumentCategory {
  PLANS = 'תוכניות',
  CONTRACTS = 'חוזים',
  PERMITS = 'רישויים',
  CERTIFICATES = 'תעודות',
  INVOICES = 'חשבונות',
  STANDARDS_APPROVALS = 'תקנים ואישורים',
  OTHER = 'אחר',
}

export enum SignatureStatus {
  SIGNED = "נחתם",
  PENDING = "ממתין לחתימה",
  REJECTED = "נדחה",
}

export interface Signature {
  userId: string;
  userName: string;
  status: SignatureStatus;
  signedAt?: string; // ISO date string, present if status is SIGNED
  roleAtSigning?: UserRole; // Present if status is SIGNED
}

export interface ProjectDocument {
  id: string;
  name: string;
  description?: string;
  uploadedByUserId: string;
  uploadDate: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  category: DocumentCategory;
  requiredSignatures: Signature[];
  status: 'טיוטה' | 'ממתין לחתימות' | 'חתום חלקית' | 'חתום במלואו' | 'נדחה';
  version?: string;
  projectId: string;
}

// Budget and Expense Management
export interface BudgetItem {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  category: string;
  budgetedAmount: number;
  contractorOrSupplierId?: string;
}

export interface Expense {
  id: string;
  projectId: string;
  budgetItemId?: string;
  description: string;
  amount: number;
  date: string;
  supplierName?: string;
  invoiceNumber?: string;
  receiptUrl?: string;
  category: DocumentCategory | 'הוצאה כללית';
  paidByUserId?: string;
}

// Site Media
export interface SiteMedia {
  id: string;
  projectId: string;
  uploadedByUserId: string;
  uploadDate: string;
  fileUrl: string;
  fileName: string;
  fileType: 'image' | 'video';
  mimeType: string;
  caption?: string;
  locationDescription?: string;
  timestamp?: string;
  relatedTaskId?: string;
  relatedIssueId?: string;
  relatedChecklistItemId?: string;
}

// Reports
export type ReportType = 'יומי' | 'שבועי' | 'חודשי' | 'סיכום שלב' | 'סיכום תקינות';
export interface ProjectReport {
  id: string;
  projectId: string;
  generatedByUserId?: string;
  reportType: ReportType;
  generatedAt: string;
  title: string;
  content: string;
  coveredPeriodStart?: string;
  coveredPeriodEnd?: string;
  relatedStageId?: string;
}

// Issue Tracking System
export enum IssueStatus {
  OPEN = 'פתוחה',
  IN_PROGRESS = 'בטיפול',
  RESOLVED = 'נפתרה',
  CLOSED = 'סגורה',
  REJECTED = 'נדחתה',
  PENDING_VERIFICATION = 'ממתינה לאישור'
}

export enum IssuePriority {
  LOW = 'נמוכה',
  MEDIUM = 'בינונית',
  HIGH = 'גבוהה',
  CRITICAL = 'קריטית'
}

export interface Issue {
  id: string;
  projectId: string;
  title: string;
  description: string;
  reportedByUserId: string;
  reportedAt: string;
  updatedAt?: string;
  assignedToUserId?: string;
  status: IssueStatus;
  priority: IssuePriority;
  stageId?: string;
  locationDescription?: string;
  relatedMediaIds?: string[];
  resolutionDetails?: string;
  targetResolutionDate?: string;
  resolvedByUserId?: string;
  resolvedAt?: string;
  relatedChecklistItemId?: string;
}

// Calendar Integration
export enum EventType {
  MEETING = 'פגישה',
  AUDIT = 'ביקורת',
  SITE_EVENT = 'אירוע באתר',
  IMPORTANT_REMINDER = 'תזכורת חשובה',
  STANDARD_CHECK = 'בדיקת תקן',
  OTHER = 'אחר',
}
export interface CalendarEvent {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
  eventType: EventType;
  participantUserIds: string[];
  createdByUserId: string;
  isAllDay?: boolean;
  externalId?: string;
  source?: 'Google' | 'Outlook' | 'Internal';
}

// Delivery Coordination
export enum DeliveryStatus {
  REQUEST_SENT = 'בקשה נשלחה',
  PENDING_SUPPLIER_APPROVAL = 'ממתין לאישור ספק',
  APPROVED = 'אושר',
  IN_TRANSIT = 'בדרך',
  RECEIVED_ON_SITE = 'התקבל באתר',
  REJECTED = 'נדחה',
  CANCELLED = 'בוטל'
}

export interface DeliveryRequest {
  id: string;
  projectId: string;
  materialName: string;
  quantity: number;
  unit: string;
  supplierNameOrId: string;
  requestedDeliveryDate: string;
  confirmedDeliveryDate?: string;
  actualDeliveryDate?: string;
  status: DeliveryStatus;
  notes?: string;
  createdByUseriD: string;
  invoiceNumber?: string;
  attachedDocumentId?: string;
}

// --- Notification System ---
export enum NotificationType {
  NEW_TASK_ASSIGNED = 'משימה חדשה שויכה',
  TASK_STATUS_UPDATED = 'סטטוס משימה עודכן',
  TASK_OVERDUE = 'משימה עברה את תאריך היעד',
  NEW_CHAT_MESSAGE = 'הודעה חדשה בצ\'אט',
  DOCUMENT_SIGNATURE_REQUESTED = 'נדרשת חתימה על מסמך',
  DOCUMENT_SIGNED = 'מסמך נחתם',
  ISSUE_ASSIGNED = 'תקלה חדשה שויכה',
  ISSUE_STATUS_UPDATED = 'סטטוס תקלה עודכן',
  ISSUE_OVERDUE = 'תקלה עברה את תאריך היעד לטיפול',
  CALENDAR_EVENT_INVITE = 'הזמנה לאירוע ביומן',
  DELIVERY_STATUS_UPDATE = 'עדכון סטטוס משלוח',
  STAGE_STATUS_UPDATE = 'עדכון סטטוס שלב בפרויקט',
  STAGE_PROFESSIONAL_ASSIGNED = "שויכת לשלב בפרויקט",
  STAGE_PROFESSIONAL_UNASSIGNED = "הוסרת משיוך לשלב בפרויקט",
  GENERAL_INFO = 'מידע כללי',
  NON_COMPLIANCE_REPORTED = "דיווח על אי-עמידה בתקן",
  COMPLIANCE_CHECK_ASSIGNED = "בדיקת תאימות שויכה",
  COMPLIANCE_STATUS_UPDATED = "סטטוס תאימות עודכן",
}

export type RelatedItemType = 'task' | 'document' | 'issue' | 'chat' | 'calendar' | 'delivery' | 'stage' | 'user' | 'project' | 'buildingStandard' | 'complianceChecklistItem';

export interface Notification {
  id: string;
  userId: string;
  projectId: string;
  type: NotificationType;
  message: string;
  relatedItemId?: string;
  relatedItemType?: RelatedItemType;
  timestamp: string;
  isRead: boolean;
}
// --- End Notification System ---

// --- Activity Log System ---
export enum ActivityActionType {
  USER_LOGIN = "התחברות למערכת",
  USER_LOGOUT = "התנתקות מהמערכת",
  PROJECT_CREATED = "יצירת פרויקט חדש",
  PROJECT_LOADED = "טעינת פרויקט",
  STAGE_STATUS_UPDATED = "עדכון סטטוס שלב",
  STAGE_DETAILS_UPDATED = "עדכון פרטי שלב",
  STAGE_FOCUS_CHANGED = "שינוי שלב בפוקוס",
  STAGE_PROFESSIONALS_UPDATED = "עדכון בעלי מקצוע משויכים לשלב",
  TASK_CREATED = "יצירת משימה",
  TASK_UPDATED = "עדכון משימה",
  TASK_DELETED = "מחיקת משימה",
  ISSUE_CREATED = "פתיחת תקלה",
  ISSUE_UPDATED = "עדכון תקלה",
  ISSUE_DELETED = "מחיקת תקלה",
  DOCUMENT_UPLOADED = "העלאת מסמך",
  DOCUMENT_SIGNED = "חתימה על מסמך",
  CHAT_MESSAGE_SENT = "שליחת הודעת צ'אט",
  ATTENDANCE_MARKED = "דיווח נוכחות",
  BUDGET_ITEM_ADDED = "הוספת סעיף תקציב",
  EXPENSE_ADDED = "הוספת הוצאה",
  SITE_MEDIA_UPLOADED = "העלאת מדיה לאתר",
  REPORT_GENERATED = "הפקת דוח",
  CALENDAR_EVENT_CREATED = "יצירת אירוע ביומן",
  CALENDAR_EVENT_UPDATED = "עדכון אירוע ביומן",
  CALENDAR_EVENT_DELETED = "מחיקת אירוע ביומן",
  DELIVERY_REQUEST_CREATED = "יצירת בקשת משלוח",
  DELIVERY_REQUEST_UPDATED = "עדכון בקשת משלוח",
  COMPLIANCE_CHECK_PERFORMED = "ביצוע בדיקת תאימות לתקן",
  COMPLIANCE_CHECKLIST_ITEM_UPDATED = "עדכון פריט ברשימת תאימות",
  BUILDING_STANDARD_VIEWED = "צפייה בתקן בנייה",
  COMPLIANCE_REPORT_GENERATED = "הפקת דוח תקינות",
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  actionType: ActivityActionType;
  description: string; 
  relatedItemId?: string; 
  relatedItemType?: RelatedItemType;
  projectId: string;
}
// --- End Activity Log System ---