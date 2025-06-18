import React from 'react';
import { Notification, NotificationType, RelatedItemType } from '../types';
import { BellIcon, CheckCircleIcon, ClipboardDocumentListIcon, DocumentTextIcon, ExclamationTriangleIcon, CalendarIcon, ChatBubbleLeftRightIcon, TruckIcon, BuildingIcon as StageIcon, EyeIcon } from './common/Icons'; // Added EyeIcon
import Button from './common/Button';

interface NotificationsDropdownProps {
  isOpen: boolean;
  notifications: Notification[]; // Should be pre-filtered unread notifications for the current user
  onClose: () => void;
  onMarkAsRead: (notificationId: string, relatedItemId?: string, relatedItemType?: RelatedItemType) => void;
  onMarkAllAsRead: () => void;
}

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case NotificationType.NEW_TASK_ASSIGNED:
    case NotificationType.TASK_STATUS_UPDATED:
      return <ClipboardDocumentListIcon className="w-5 h-5 text-blue-500" />;
    case NotificationType.NEW_CHAT_MESSAGE:
      return <ChatBubbleLeftRightIcon className="w-5 h-5 text-green-500" />;
    case NotificationType.DOCUMENT_SIGNATURE_REQUESTED:
    case NotificationType.DOCUMENT_SIGNED:
      return <DocumentTextIcon className="w-5 h-5 text-purple-500" />;
    case NotificationType.ISSUE_ASSIGNED:
    case NotificationType.ISSUE_STATUS_UPDATED:
      return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
    case NotificationType.CALENDAR_EVENT_INVITE:
      return <CalendarIcon className="w-5 h-5 text-yellow-500" />;
    case NotificationType.DELIVERY_STATUS_UPDATE:
        return <TruckIcon className="w-5 h-5 text-cyan-500" />;
    case NotificationType.STAGE_STATUS_UPDATE:
        return <StageIcon className="w-5 h-5 text-indigo-500" />;
    default:
      return <BellIcon className="w-5 h-5 text-slate-500" />;
  }
};

const formatRelativeTime = (isoTimestamp: string) => {
  const now = new Date();
  const notificationDate = new Date(isoTimestamp);
  const diffSeconds = Math.round((now.getTime() - notificationDate.getTime()) / 1000);

  if (diffSeconds < 60) return `לפני ${diffSeconds} שנ'`;
  const diffMinutes = Math.round(diffSeconds / 60);
  if (diffMinutes < 60) return `לפני ${diffMinutes} דק'`;
  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `לפני ${diffHours} שע'`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays === 1) return `אתמול`;
  if (diffDays < 7) return `לפני ${diffDays} ימים`;
  return notificationDate.toLocaleDateString('he-IL');
};

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
  isOpen,
  notifications,
  onClose,
  onMarkAsRead,
  onMarkAllAsRead,
}) => {
  if (!isOpen) return null;

  const handleNotificationClick = (notification: Notification) => {
    onMarkAsRead(notification.id, notification.relatedItemId, notification.relatedItemType);
  };

  return (
    <div className="absolute top-full right-0 mt-2 w-80 max-w-sm bg-white rounded-md shadow-lg border border-slate-200 z-50 text-slate-700">
      <div className="px-4 py-3 border-b border-slate-200 flex justify-between items-center">
        <h3 className="text-md font-semibold">התראות</h3>
        {notifications.length > 0 && (
          <Button variant="ghost" size="sm" onClick={onMarkAllAsRead} className="text-xs">
            סמן הכל כנקרא
          </Button>
        )}
      </div>
      {notifications.length === 0 ? (
        <p className="p-4 text-sm text-slate-500 text-center">אין התראות חדשות.</p>
      ) : (
        <ul className="max-h-96 overflow-y-auto divide-y divide-slate-100">
          {notifications.map(notification => (
            <li key={notification.id} 
                className="p-3 hover:bg-slate-50 cursor-pointer"
                onClick={() => handleNotificationClick(notification)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && handleNotificationClick(notification)}
            >
              <div className="flex items-start space-x-3 space-x-reverse">
                <div className="flex-shrink-0 mt-0.5">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-grow">
                  <p className="text-sm leading-tight">{notification.message}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{formatRelativeTime(notification.timestamp)}</p>
                </div>
                {!notification.isRead && (
                  <div className="flex-shrink-0 self-center">
                     <span className="block h-2 w-2 bg-blue-500 rounded-full" title="לא נקרא"></span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="px-4 py-2 border-t border-slate-100 text-center">
        {/* Placeholder for "View All Notifications" if needed in future */}
      </div>
    </div>
  );
};

export default NotificationsDropdown;
