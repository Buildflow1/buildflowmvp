
import React from 'react';
import { Stage, StageStatus, User, StageComplianceStatus } from '../types';
import { CheckCircleIcon, IconProps, ClockIcon, PencilSquareIcon, XCircleIcon, EyeIcon, UsersIcon, ShieldCheckIcon, ExclamationTriangleIcon } from './common/Icons'; 
import Button from './common/Button';


interface StageCardProps {
  stage: Stage;
  isCurrentFocused: boolean; 
  onEditStatus?: () => void; 
  allUsers: User[]; // To resolve user names
}

const StageCard: React.FC<StageCardProps> = ({ stage, isCurrentFocused, onEditStatus, allUsers }) => {
  let cardClasses = "p-4 rounded-lg border flex flex-col sm:flex-row items-start justify-between space-x-3 space-x-reverse transition-all duration-300";
  let statusIcon;
  let statusTextClasses = "";

  switch (stage.status) {
    case StageStatus.COMPLETED:
      cardClasses += " bg-green-50 border-green-300 opacity-90";
      statusIcon = <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />;
      statusTextClasses = "text-green-700";
      break;
    case StageStatus.IN_PROGRESS:
      cardClasses += " bg-blue-50 border-blue-500";
      statusIcon = (
        <div className="relative flex-shrink-0 mt-1">
          {isCurrentFocused && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
          )}
          {stage.icon ? React.cloneElement(stage.icon as React.ReactElement<IconProps>, { className: "w-6 h-6 text-blue-600" }) : <div className="w-6 h-6 bg-blue-200 rounded-full"></div> }
        </div>
      );
      statusTextClasses = "text-blue-700";
      break;
    case StageStatus.DELAYED:
      cardClasses += " bg-red-50 border-red-400";
      statusIcon = <XCircleIcon className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />;
      statusTextClasses = "text-red-700";
      break;
    case StageStatus.PENDING_REVIEW:
      cardClasses += " bg-yellow-50 border-yellow-400";
      statusIcon = <EyeIcon className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />; 
      statusTextClasses = "text-yellow-700";
      break;
    case StageStatus.NOT_STARTED:
    default:
      cardClasses += " bg-slate-50 border-slate-300";
      statusIcon = stage.icon ? React.cloneElement(stage.icon as React.ReactElement<IconProps>, { className: "w-6 h-6 text-slate-400 flex-shrink-0 mt-1" }) : <ClockIcon className="w-6 h-6 text-slate-400 flex-shrink-0 mt-1"/>;
      statusTextClasses = "text-slate-700";
      break;
  }
   if (isCurrentFocused && stage.status !== StageStatus.IN_PROGRESS) {
    cardClasses += " shadow-md scale-105"; 
  }

  const assignedProfessionals = stage.assignedUserIds
    ?.map(userId => allUsers.find(u => u.id === userId))
    .filter(Boolean) as User[];

  const getComplianceStatusDisplay = (status?: StageComplianceStatus) => {
    switch (status) {
        case 'Compliant': return <span className="text-green-600 flex items-center"><ShieldCheckIcon className="w-3.5 h-3.5 mr-1 rtl:ml-1 rtl:mr-0"/>תקין</span>;
        case 'NonCompliantCritical':
        case 'NonCompliantImportant':
             return <span className="text-red-600 flex items-center"><ExclamationTriangleIcon className="w-3.5 h-3.5 mr-1 rtl:ml-1 rtl:mr-0"/>אי התאמות</span>;
        case 'PendingChecks': return <span className="text-yellow-600 flex items-center"><ClockIcon className="w-3.5 h-3.5 mr-1 rtl:ml-1 rtl:mr-0"/>בדיקות ממתינות</span>;
        case 'NotChecked':
        default: return <span className="text-slate-500">לא נבדק</span>;
    }
  };


  return (
    <div className={cardClasses}>
      <div className="flex items-start space-x-3 space-x-reverse flex-grow">
        {statusIcon}
        <div className="flex-grow">
          <h4 className={`font-semibold ${statusTextClasses}`}>
            {stage.name}
          </h4>
          <p className={`text-sm ${statusTextClasses.replace('-700', '-600').replace('-500','-400') }`}>
            {stage.description}
          </p>
          <p className={`text-xs mt-1 font-medium ${statusTextClasses}`}>סטטוס: {stage.status}</p>
          {stage.status === StageStatus.DELAYED && stage.delayReason && (
            <p className="text-xs text-red-500 mt-0.5">סיבת עיכוב: {stage.delayReason}</p>
          )}
           <div className="text-xs text-slate-500 mt-1">
            <span>תכנון: {new Date(stage.plannedStartDate).toLocaleDateString('he-IL')} - {new Date(stage.plannedEndDate).toLocaleDateString('he-IL')}</span>
            {stage.actualStartDate && (
                <span className="ml-2 mr-2 rtl:mr-2 rtl:ml-2">בפועל: {new Date(stage.actualStartDate).toLocaleDateString('he-IL')}
                {stage.actualEndDate ? ` - ${new Date(stage.actualEndDate).toLocaleDateString('he-IL')}` : (stage.status === StageStatus.IN_PROGRESS || stage.status === StageStatus.DELAYED ? ' - 진행중' : '')}
                </span>
            )}
          </div>
           { (stage.complianceStatus || stage.complianceSummary) && (
            <div className="text-xs mt-1">
                <span className="font-medium">תקינות: </span>
                {getComplianceStatusDisplay(stage.complianceStatus)}
                {stage.complianceSummary && <span className="text-slate-500 text-xs ml-1 rtl:mr-1 rtl:ml-0">({stage.complianceSummary})</span>}
            </div>
          )}
          {assignedProfessionals && assignedProfessionals.length > 0 && (
            <div className="mt-2 pt-2 border-t border-slate-200/60">
                <h5 className="text-xs font-semibold text-slate-600 mb-1 flex items-center">
                    <UsersIcon className="w-3.5 h-3.5 mr-1 rtl:ml-1 rtl:mr-0 text-slate-500" />
                    בעלי מקצוע משויכים:
                </h5>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {assignedProfessionals.map(user => (
                        <span key={user.id} className="text-xs text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded-full">
                            {user.name} ({user.role})
                        </span>
                    ))}
                </div>
            </div>
          )}
        </div>
      </div>
      {onEditStatus && (
        <Button variant="ghost" size="sm" onClick={onEditStatus} className="mt-2 sm:mt-0 self-start sm:self-center" aria-label={`ערוך סטטוס שלב ${stage.name}`}>
            <PencilSquareIcon className="w-4 h-4 text-slate-500"/>
        </Button>
      )}
    </div>
  );
};

export default StageCard;