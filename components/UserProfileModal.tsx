
import React from 'react';
import { User, WorkHistoryEntry } from '../types';
import Modal from './common/Modal';
// FIX: Added ClockIcon to the import
import { UserCircleIcon, BriefcaseIcon, PhoneIcon, CalendarDaysIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from './common/Icons';

interface UserProfileModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({ user, isOpen, onClose }) => {
  const availabilityColor = user.availability === 'זמין' ? 'text-green-500' : 
                           user.availability === 'לא זמין' ? 'text-yellow-500' : 'text-red-500';
  const AvailabilityIcon = user.availability === 'זמין' ? CheckCircleIcon : 
                           user.availability === 'לא זמין' ? ClockIcon : XCircleIcon;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`פרופיל משתמש: ${user.name}`}>
      <div className="space-y-6">
        <div className="flex items-center space-x-4 space-x-reverse">
          {user.profilePictureUrl ? (
            <img src={user.profilePictureUrl} alt={user.name} className="w-24 h-24 rounded-full object-cover shadow-md" />
          ) : (
            <UserCircleIcon className="w-24 h-24 text-slate-400" />
          )}
          <div>
            <h2 className="text-2xl font-semibold text-slate-800">{user.name}</h2>
            <p className="text-slate-600">{user.role}</p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 space-y-4">
          {user.specialization && (
            <div className="flex items-start">
              <BriefcaseIcon className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-medium text-slate-500">תחום התמחות</h3>
                <p className="text-slate-700">{user.specialization}</p>
              </div>
            </div>
          )}
          {user.contactPhoneNumber && (
            <div className="flex items-start">
              <PhoneIcon className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-medium text-slate-500">מספר טלפון</h3>
                <p className="text-slate-700">{user.contactPhoneNumber}</p>
              </div>
            </div>
          )}
          {user.availability && (
            <div className="flex items-start">
              <AvailabilityIcon className={`w-5 h-5 ${availabilityColor} mr-3 mt-1 flex-shrink-0`} />
              <div>
                <h3 className="text-sm font-medium text-slate-500">זמינות</h3>
                <p className={`${availabilityColor} font-semibold`}>{user.availability}</p>
              </div>
            </div>
          )}
        </div>

        {user.workHistory && user.workHistory.length > 0 && (
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-700 mb-3 flex items-center">
              <CalendarDaysIcon className="w-5 h-5 text-blue-500 mr-2" />
              היסטוריית עבודה
            </h3>
            <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
              {user.workHistory.map((entry, index) => (
                <li key={index} className="p-3 bg-slate-50 rounded-md border border-slate-200">
                  <p className="font-semibold text-slate-800">{entry.projectName} ({entry.role})</p>
                  <p className="text-sm text-slate-500">{entry.duration}</p>
                  {entry.description && <p className="text-sm text-slate-600 mt-1">{entry.description}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default UserProfileModal;