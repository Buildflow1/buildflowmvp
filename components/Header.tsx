import React, { useState, useMemo, useEffect, useRef } from 'react';
import { User, Notification, Project } from '../types'; 
import Button from './common/Button';
import { BuildingIcon, UserCircleIcon, LogoutIcon, ChevronDownIcon, BellIcon } from './common/Icons'; 
import NotificationsDropdown from './NotificationsDropdown';

interface HeaderProps {
  currentUser: User;
  currentProject: Project | null; 
  projects: Project[]; 
  onSwitchProject: (projectId: string) => void; 
  onLogout: () => void;
  onOpenUserProfile: () => void;
  notifications: Notification[];
  onMarkNotificationAsRead: (notificationId: string) => void;
  onMarkAllNotificationsAsRead: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentUser, 
  currentProject,
  projects,
  onSwitchProject,
  onLogout, 
  onOpenUserProfile,
  notifications,
  onMarkNotificationAsRead,
  onMarkAllNotificationsAsRead 
}) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsButtonRef = useRef<HTMLButtonElement>(null);
  const notificationsDropdownRef = useRef<HTMLDivElement>(null);

  const currentUserNotifications = useMemo(() => 
    notifications.filter(n => n.userId === currentUser.id && n.projectId === currentProject?.id), 
    [notifications, currentUser.id, currentProject?.id]
  );

  const unreadCount = useMemo(() => 
    currentUserNotifications.filter(n => !n.isRead).length, 
    [currentUserNotifications]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationsButtonRef.current &&
        !notificationsButtonRef.current.contains(event.target as Node) &&
        notificationsDropdownRef.current &&
        !notificationsDropdownRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNotificationItemClick = (notificationId: string) => {
    onMarkNotificationAsRead(notificationId);
    if (unreadCount === 1) {
        setIsNotificationsOpen(false);
    }
  };
  
  const handleMarkAllReadAndClose = () => {
    onMarkAllNotificationsAsRead();
    setIsNotificationsOpen(false);
  }

  return (
    <header className="bg-slate-800 text-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 space-x-reverse">
            <BuildingIcon className="h-8 w-8 text-blue-400" />
            <div>
                <h1 className="text-2xl font-bold">מנהל בנייה חכם</h1>
                <div className="text-xs text-slate-400 -mt-1">
                    {currentProject ? currentProject.name : "לא נבחר פרויקט"}
                </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            {projects.length > 0 && ( // Show selector if there's at least one project
                <select 
                    value={currentProject?.id || ''} 
                    onChange={(e) => onSwitchProject(e.target.value)}
                    className="bg-slate-700 text-white text-sm rounded-md p-2 border border-slate-600 hover:bg-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none"
                    aria-label="בחר פרויקט"
                >
                    {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>
            )}
            {/* "Add New Project" button removed from here */}

            <div className="relative">
              <button
                ref={notificationsButtonRef}
                onClick={() => setIsNotificationsOpen(prev => !prev)}
                className="relative p-2 rounded-full hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                aria-label="התראות"
                disabled={!currentProject} 
              >
                <BellIcon className="h-6 w-6 text-slate-300" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 block h-5 w-5 transform -translate-y-1/2 translate-x-1/2 rounded-full bg-red-600 text-white text-xs flex items-center justify-center ring-2 ring-slate-800">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
              {isNotificationsOpen && currentProject && (
                 <div ref={notificationsDropdownRef}>
                    <NotificationsDropdown
                        isOpen={isNotificationsOpen}
                        notifications={currentUserNotifications.filter(n => !n.isRead)}
                        onClose={() => setIsNotificationsOpen(false)}
                        onMarkAsRead={handleNotificationItemClick}
                        onMarkAllAsRead={handleMarkAllReadAndClose}
                    />
                 </div>
              )}
            </div>

            <button 
              onClick={onOpenUserProfile} 
              className="flex items-center space-x-2 space-x-reverse hover:bg-slate-700 p-2 rounded-md transition-colors"
              aria-label="פתח פרופיל משתמש"
            >
              {currentUser.profilePictureUrl ? (
                <img src={currentUser.profilePictureUrl} alt={currentUser.name} className="h-10 w-10 rounded-full object-cover border-2 border-slate-500" />
              ) : (
                <UserCircleIcon className="h-10 w-10 text-slate-300" />
              )}
              <div className="text-right">
                <span className="font-medium">{currentUser.name}</span>
                <span className="block text-xs text-slate-400">{currentUser.role}</span>
              </div>
              <ChevronDownIcon className="w-4 h-4 text-slate-400" />
            </button>
            <Button onClick={onLogout} variant="ghost" size="sm" className="text-slate-300 hover:bg-slate-700 hover:text-white border-slate-600">
              <LogoutIcon className="w-5 h-5 ml-1 rtl:mr-1 rtl:ml-0" />
              התנתק
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;