
import React, { useState } from 'react';
import { CalendarEvent, User, EventType, UserRole, Project } from '../types'; // Added Project
import { EVENT_TYPE_OPTIONS } from '../constants';
import Button from './common/Button';
import Modal from './common/Modal';
import { CalendarIcon, PlusCircleIcon, PencilSquareIcon, TrashIcon, UsersIcon, EyeIcon } from './common/Icons';

interface CalendarIntegrationViewProps {
  events: CalendarEvent[];
  onAddEvent: (eventData: Omit<CalendarEvent, 'id' | 'projectId' | 'createdByUserId'>) => void;
  onUpdateEvent: (eventData: CalendarEvent) => void;
  onDeleteEvent: (eventId: string) => void;
  currentUser: User;
  allUsers: User[];
  currentProject: Project | null; // Changed from projectId to currentProject
}

const CalendarIntegrationView: React.FC<CalendarIntegrationViewProps> = ({
  events, onAddEvent, onUpdateEvent, onDeleteEvent, currentUser, allUsers, currentProject
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [viewingEvent, setViewingEvent] = useState<CalendarEvent | null>(null);

  const initialEventState: Omit<CalendarEvent, 'id' | 'projectId' | 'createdByUserId'> = {
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    eventType: EventType.MEETING, // Default to first enum value
    participantUserIds: [currentUser.id],
    isAllDay: false,
    source: 'Internal',
  };
  const [newEventData, setNewEventData] = useState(initialEventState);

  const handleOpenModal = (event?: CalendarEvent) => {
    if (!currentProject) return;
    if (event) {
      setEditingEvent(event);
      setNewEventData({
        title: event.title,
        description: event.description || '',
        startTime: event.startTime ? new Date(event.startTime).toISOString().substring(0, 16) : '',
        endTime: event.endTime ? new Date(event.endTime).toISOString().substring(0, 16) : '',
        location: event.location || '',
        eventType: event.eventType,
        participantUserIds: event.participantUserIds || [],
        isAllDay: event.isAllDay || false,
        source: event.source || 'Internal',
      });
    } else {
      setEditingEvent(null);
      setNewEventData(initialEventState);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
    setNewEventData(initialEventState);
    setViewingEvent(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setNewEventData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setNewEventData(prev => ({ ...prev, [name]: name === 'eventType' ? value as EventType : value }));
    }
  };
  
  const handleParticipantsChange = (userId: string) => {
    setNewEventData(prev => {
        const newParticipants = prev.participantUserIds.includes(userId)
            ? prev.participantUserIds.filter(id => id !== userId)
            : [...prev.participantUserIds, userId];
        return {...prev, participantUserIds: newParticipants};
    });
  };

  const handleSubmitEvent = () => {
    if (!newEventData.title || !newEventData.startTime || !newEventData.endTime || !currentProject) {
      alert("כותרת, שעת התחלה, שעת סיום ובחירת פרויקט הם שדות חובה.");
      return;
    }
    const payload = {
        ...newEventData,
        startTime: new Date(newEventData.startTime).toISOString(),
        endTime: new Date(newEventData.endTime).toISOString(),
    };
    if (editingEvent) {
      onUpdateEvent({ ...editingEvent, ...payload });
    } else {
      onAddEvent(payload);
    }
    handleCloseModal();
  };

  const handleDelete = (eventId: string) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק אירוע זה?')) {
      onDeleteEvent(eventId);
      if (viewingEvent?.id === eventId) setViewingEvent(null);
    }
  };
  
  const getUserName = (userId: string) => allUsers.find(u => u.id === userId)?.name || 'לא ידוע';

  const formatDateTime = (isoString: string) => new Date(isoString).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short'});

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-slate-700 flex items-center">
          <CalendarIcon className="w-6 h-6 mr-2 rtl:ml-2 rtl:mr-0 text-blue-500" />
          יומן ופגישות
        </h3>
        <Button onClick={() => handleOpenModal()} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
          הוסף אירוע
        </Button>
      </div>
      
      {!currentProject ? (
        <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל אירועים ביומן.</p>
      ) : events.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין אירועים מתוכננים.</p>
      ) : (
        <div className="space-y-3">
          {events.map(event => (
            <div key={event.id} className="border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600">{event.title}</h4>
                  <p className="text-sm text-slate-500">{event.eventType} - {formatDateTime(event.startTime)} עד {formatDateTime(event.endTime)}</p>
                  {event.location && <p className="text-xs text-slate-400">מיקום: {event.location}</p>}
                </div>
                <div className="flex space-x-1 space-x-reverse rtl:space-x-reverse">
                    <Button size="sm" variant="ghost" onClick={() => setViewingEvent(event)} icon={<EyeIcon className="w-4 h-4" />} aria-label="הצג פרטי אירוע"><></></Button>
                    {(currentUser.id === event.createdByUserId || currentUser.role === UserRole.PROJECT_MANAGER) && (
                        <>
                            <Button size="sm" variant="ghost" onClick={() => handleOpenModal(event)} icon={<PencilSquareIcon className="w-4 h-4" />} aria-label="ערוך אירוע"><></></Button>
                            <Button size="sm" variant="ghost" onClick={() => handleDelete(event.id)} className="text-red-500 hover:text-red-700" icon={<TrashIcon className="w-4 h-4" />} aria-label="מחק אירוע"><></></Button>
                        </>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {(isModalOpen || viewingEvent) && currentProject && (
        <Modal
          isOpen={isModalOpen || !!viewingEvent}
          onClose={handleCloseModal}
          title={editingEvent ? 'עריכת אירוע' : (viewingEvent ? 'פרטי אירוע' : 'הוספת אירוע חדש')}
          footerContent={
            <>
              <Button variant="ghost" onClick={handleCloseModal}>ביטול</Button>
              {!viewingEvent && (
                <Button variant="primary" onClick={handleSubmitEvent} icon={editingEvent ? <PencilSquareIcon /> : <PlusCircleIcon />}>
                  {editingEvent ? 'שמור שינויים' : 'הוסף אירוע'}
                </Button>
              )}
            </>
          }
        >
          {viewingEvent && !isModalOpen ? ( 
             <div className="space-y-3 text-sm">
                <p><strong>כותרת:</strong> {viewingEvent.title}</p>
                <p><strong>סוג:</strong> {viewingEvent.eventType}</p>
                <p><strong>התחלה:</strong> {formatDateTime(viewingEvent.startTime)}</p>
                <p><strong>סיום:</strong> {formatDateTime(viewingEvent.endTime)}</p>
                {viewingEvent.location && <p><strong>מיקום:</strong> {viewingEvent.location}</p>}
                {viewingEvent.description && <p><strong>תיאור:</strong> {viewingEvent.description}</p>}
                {viewingEvent.isAllDay && <p><strong>אירוע ליום שלם</strong></p>}
                <p><strong>משתתפים:</strong> {viewingEvent.participantUserIds.map(getUserName).join(', ')}</p>
                <p><strong>נוצר ע"י:</strong> {getUserName(viewingEvent.createdByUserId)}</p>
                {viewingEvent.source && <p><strong>מקור:</strong> {viewingEvent.source}</p>}
             </div>
          ) : ( 
            <form className="space-y-4 text-sm">
                <div>
                <label htmlFor="eventTitle" className="block font-medium text-slate-700">כותרת</label>
                <input type="text" name="title" id="eventTitle" value={newEventData.title} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md"/>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="startTime" className="block font-medium text-slate-700">שעת התחלה</label>
                        <input type="datetime-local" name="startTime" id="startTime" value={newEventData.startTime} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                    <div>
                        <label htmlFor="endTime" className="block font-medium text-slate-700">שעת סיום</label>
                        <input type="datetime-local" name="endTime" id="endTime" value={newEventData.endTime} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                </div>
                <div className="flex items-center">
                    <input type="checkbox" name="isAllDay" id="isAllDay" checked={newEventData.isAllDay} onChange={handleInputChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"/>
                    <label htmlFor="isAllDay" className="ml-2 block text-sm text-gray-900">אירוע ליום שלם</label>
                </div>
                <div>
                    <label htmlFor="eventType" className="block font-medium text-slate-700">סוג אירוע</label>
                    <select name="eventType" id="eventType" value={newEventData.eventType} onChange={handleInputChange} className="mt-1 block w-full p-2 border rounded-md">
                        {EVENT_TYPE_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="location" className="block font-medium text-slate-700">מיקום (אופציונלי)</label>
                    <input type="text" name="location" id="location" value={newEventData.location} onChange={handleInputChange} className="mt-1 block w-full p-2 border rounded-md"/>
                </div>
                <div>
                    <label htmlFor="description" className="block font-medium text-slate-700">תיאור (אופציונלי)</label>
                    <textarea name="description" id="description" value={newEventData.description} onChange={handleInputChange} rows={2} className="mt-1 block w-full p-2 border rounded-md"/>
                </div>
                <div>
                    <label className="block font-medium text-slate-700">משתתפים</label>
                    <div className="mt-1 max-h-32 overflow-y-auto space-y-1 border p-2 rounded-md">
                        {allUsers.map(user => (
                            <label key={user.id} className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer hover:bg-slate-50 p-1 rounded">
                                <input type="checkbox" value={user.id} checked={newEventData.participantUserIds.includes(user.id)} onChange={() => handleParticipantsChange(user.id)}
                                    className="form-checkbox h-4 w-4 text-blue-600"/>
                                <span>{user.name} ({user.role})</span>
                            </label>
                        ))}
                    </div>
                </div>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
};

export default CalendarIntegrationView;
