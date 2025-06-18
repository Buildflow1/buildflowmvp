import React from 'react';
import { AttendanceRecord, User, UserRole } from '../types';
import Button from './common/Button';
import { ClockIcon, UserCircleIcon, UsersIcon } from './common/Icons';

interface AttendanceTrackingProps {
  attendanceRecords: AttendanceRecord[];
  currentUser: User;
  onMarkAttendance: (userId: string, type: 'checkIn' | 'checkOut') => void;
  allUsers: User[];
}

const AttendanceTracking: React.FC<AttendanceTrackingProps> = ({ attendanceRecords, currentUser, onMarkAttendance, allUsers }) => {
  const today = new Date().toISOString().split('T')[0];

  const currentUserTodayRecord = attendanceRecords.find(
    r => r.userId === currentUser.id && r.date === today
  );

  const canCheckIn = !currentUserTodayRecord || !currentUserTodayRecord.checkInTime;
  const canCheckOut = currentUserTodayRecord && currentUserTodayRecord.checkInTime && !currentUserTodayRecord.checkOutTime;

  const formatTime = (isoTime?: string) => {
    if (!isoTime) return '--:--';
    return new Date(isoTime).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
  };
  
  const calculateHours = (checkIn?: string, checkOut?: string): string => {
      if(!checkIn || !checkOut) return 'לא חושב';
      const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
      if (diff <=0) return '0.00';
      return (diff / (1000 * 60 * 60)).toFixed(2);
  }

  const isManager = currentUser.role === UserRole.PROJECT_MANAGER || currentUser.role === UserRole.FOREMAN;
  
  const teamTodayAttendance = isManager ? 
    allUsers
    .filter(u => u.id !== currentUser.id && (u.role === UserRole.CONSTRUCTION_WORKER || u.role === UserRole.ELECTRICIAN || u.role === UserRole.PLUMBER || u.role === UserRole.FOREMAN )) // Filter relevant roles for team view
    .map(user => {
        const record = attendanceRecords.find(r => r.userId === user.id && r.date === today);
        return { user, record };
    }) : [];


  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold text-slate-700 mb-4">דיווח נוכחות אישי ({new Date(today).toLocaleDateString('he-IL')})</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <p className="text-sm text-slate-500">שעת כניסה:</p>
            <p className="text-lg font-semibold text-blue-600">{formatTime(currentUserTodayRecord?.checkInTime)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">שעת יציאה:</p>
            <p className="text-lg font-semibold text-red-600">{formatTime(currentUserTodayRecord?.checkOutTime)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">שעות עבודה:</p>
            <p className="text-lg font-semibold text-slate-700">
                {currentUserTodayRecord?.hoursWorked?.toFixed(2) || calculateHours(currentUserTodayRecord?.checkInTime, currentUserTodayRecord?.checkOutTime)}
            </p>
          </div>
        </div>
        <div className="mt-6 flex space-x-3 space-x-reverse">
          <Button 
            onClick={() => onMarkAttendance(currentUser.id, 'checkIn')} 
            disabled={!canCheckIn}
            variant="primary"
            icon={<ClockIcon />}
          >
            דווח כניסה
          </Button>
          <Button 
            onClick={() => onMarkAttendance(currentUser.id, 'checkOut')} 
            disabled={!canCheckOut}
            variant="secondary"
            icon={<ClockIcon />}
          >
            דווח יציאה
          </Button>
        </div>
         {currentUserTodayRecord?.notes && (
            <p className="text-sm text-slate-500 mt-3">הערות: {currentUserTodayRecord.notes}</p>
         )}
      </div>

      {isManager && (
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center">
            <UsersIcon className="w-6 h-6 mr-2 text-blue-500" />
            נוכחות צוות היום ({new Date(today).toLocaleDateString('he-IL')})
          </h3>
          {teamTodayAttendance.length === 0 ? (
            <p className="text-slate-500">אין דיווחי נוכחות מהצוות להיום.</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {teamTodayAttendance.map(({ user, record }) => (
                <div key={user.id} className="p-3 border border-slate-200 rounded-md flex items-center justify-between">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    {user.profilePictureUrl ? (
                         <img src={user.profilePictureUrl} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                        <UserCircleIcon className="w-8 h-8 text-slate-400" />
                    )}
                    <div>
                      <p className="font-medium text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.role}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    {record ? (
                      <>
                        <p>כניסה: <span className="font-semibold text-green-600">{formatTime(record.checkInTime)}</span></p>
                        <p>יציאה: <span className="font-semibold text-red-600">{formatTime(record.checkOutTime)}</span></p>
                        <p>סה"כ: <span className="font-semibold">{record.hoursWorked?.toFixed(2) || calculateHours(record.checkInTime, record.checkOutTime)} ש'</span></p>
                      </>
                    ) : (
                      <p className="text-slate-400">לא דווח</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AttendanceTracking;
