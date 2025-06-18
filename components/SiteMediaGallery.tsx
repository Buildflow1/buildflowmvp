
import React, { useState } from 'react';
import { SiteMedia, User, Project } from '../types'; // Added Project
import Button from './common/Button';
import Modal from './common/Modal';
import { PlusCircleIcon, CameraIcon, UserCircleIcon as UploaderIcon, EyeIcon } from './common/Icons';

interface SiteMediaGalleryProps {
  mediaItems: SiteMedia[];
  onAddMedia: (mediaData: Omit<SiteMedia, 'id' | 'projectId' | 'uploadedByUserId' | 'uploadDate' | 'fileUrl' | 'fileName' | 'mimeType'>, file: File) => void;
  currentUser: User;
  currentProject: Project | null; // Changed from projectId to currentProject
  allUsers: User[];
}

const SiteMediaGallery: React.FC<SiteMediaGalleryProps> = ({ mediaItems, onAddMedia, currentUser, currentProject, allUsers }) => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newMediaData, setNewMediaData] = useState<{ caption: string; locationDescription: string; fileType: 'image' | 'video'; file: File | null }>({
    caption: '',
    locationDescription: '',
    fileType: 'image',
    file: null,
  });
  const [viewingMedia, setViewingMedia] = useState<SiteMedia | null>(null);

  const getUserName = (userId: string) => allUsers.find(u => u.id === userId)?.name || 'משתמש לא ידוע';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewMediaData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileType = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'image'; 
      setNewMediaData(prev => ({ ...prev, file, fileType }));
    }
  };

  const handleConfirmUpload = () => {
    if (!newMediaData.file || !currentProject) {
      alert("בחירת קובץ ובחירת פרויקט הן חובה.");
      return;
    }
    onAddMedia(
      { caption: newMediaData.caption, locationDescription: newMediaData.locationDescription, fileType: newMediaData.fileType },
      newMediaData.file
    );
    setIsUploadModalOpen(false);
    setNewMediaData({ caption: '', locationDescription: '', fileType: 'image', file: null });
  };
  
  const formatFileSize = (bytes?: number) => {
    if (bytes === undefined) return '';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-slate-700">גלריית תמונות וסרטונים מהשטח</h3>
        <Button onClick={() => setIsUploadModalOpen(true)} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
          העלה מדיה
        </Button>
      </div>

      {!currentProject ? (
         <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל מדיה.</p>
      ) : mediaItems.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין מדיה להצגה.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mediaItems.map(item => (
            <div key={item.id} className="border border-slate-200 rounded-lg shadow-sm overflow-hidden group">
              <div className="relative aspect-video bg-slate-100">
                {item.fileType === 'image' ? (
                  <img src={item.fileUrl} alt={item.caption || item.fileName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-300">
                    <CameraIcon className="w-12 h-12 text-slate-500" />
                    <span className="ml-2 text-slate-600">וידאו (תצוגה לא נתמכת בדמו)</span>
                  </div>
                )}
                 <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center">
                    <Button variant="ghost" size="sm" onClick={() => setViewingMedia(item)} className="opacity-0 group-hover:opacity-100 !text-white !border-white hover:!bg-white hover:!text-black transition-opacity" icon={<EyeIcon />}>
                        הצג פרטים
                    </Button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-slate-700 truncate" title={item.caption || item.fileName}>{item.caption || item.fileName}</p>
                <p className="text-xs text-slate-500">
                  <UploaderIcon className="w-3 h-3 inline mr-1 rtl:ml-1 rtl:mr-0" />
                  {getUserName(item.uploadedByUserId)} - {new Date(item.uploadDate).toLocaleDateString('he-IL')}
                </p>
                {item.locationDescription && <p className="text-xs text-slate-500 truncate" title={item.locationDescription}>מיקום: {item.locationDescription}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {isUploadModalOpen && currentProject && (
        <Modal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          title="העלאת מדיה חדשה"
          footerContent={
            <>
              <Button variant="ghost" onClick={() => setIsUploadModalOpen(false)}>ביטול</Button>
              <Button variant="primary" onClick={handleConfirmUpload} icon={<PlusCircleIcon />}>העלה מדיה</Button>
            </>
          }
        >
          <form className="space-y-4">
            <div>
              <label htmlFor="mediaFile" className="block text-sm font-medium text-slate-700">בחר קובץ (תמונה או וידאו)</label>
              <input type="file" name="file" id="mediaFile" onChange={handleFileChange} accept="image/*,video/*" required
                     className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
              {newMediaData.file && <p className="text-xs text-slate-500 mt-1">נבחר: {newMediaData.file.name} ({formatFileSize(newMediaData.file.size)})</p>}
            </div>
            <div>
              <label htmlFor="mediaCaption" className="block text-sm font-medium text-slate-700">כיתוב (אופציונלי)</label>
              <input type="text" name="caption" id="mediaCaption" value={newMediaData.caption} onChange={handleInputChange}
                     className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div>
              <label htmlFor="mediaLocation" className="block text-sm font-medium text-slate-700">תיאור מיקום (אופציונלי)</label>
              <input type="text" name="locationDescription" id="mediaLocation" value={newMediaData.locationDescription} onChange={handleInputChange}
                     className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
            </div>
          </form>
        </Modal>
      )}

      {viewingMedia && (
          <Modal
            isOpen={!!viewingMedia}
            onClose={() => setViewingMedia(null)}
            title={viewingMedia.caption || viewingMedia.fileName}
          >
            <div className="space-y-3">
                {viewingMedia.fileType === 'image' ? (
                    <img src={viewingMedia.fileUrl} alt={viewingMedia.caption || viewingMedia.fileName} className="w-full h-auto max-h-[60vh] object-contain rounded-md" />
                ) : (
                    <div className="w-full aspect-video flex items-center justify-center bg-slate-300 rounded-md">
                        <CameraIcon className="w-16 h-16 text-slate-500" />
                        <span className="ml-2 text-slate-600">תצוגה מקדימה של וידאו אינה זמינה</span>
                    </div>
                )}
                {viewingMedia.caption && <p><span className="font-semibold">כיתוב:</span> {viewingMedia.caption}</p>}
                <p><span className="font-semibold">הועלה על ידי:</span> {getUserName(viewingMedia.uploadedByUserId)}</p>
                <p><span className="font-semibold">תאריך העלאה:</span> {new Date(viewingMedia.uploadDate).toLocaleString('he-IL')}</p>
                {viewingMedia.locationDescription && <p><span className="font-semibold">מיקום:</span> {viewingMedia.locationDescription}</p>}
                <p><span className="font-semibold">שם קובץ:</span> {viewingMedia.fileName}</p>
                <p><span className="font-semibold">סוג MIME:</span> {viewingMedia.mimeType}</p>
                <a href={viewingMedia.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">הורד קובץ מקורי (דמה)</a>
            </div>
          </Modal>
      )}
    </div>
  );
};

export default SiteMediaGallery;