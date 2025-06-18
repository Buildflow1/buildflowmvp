
import React, { useState, useCallback } from 'react';
import { ProjectDocument, User, Signature, DocumentCategory, UserRole, Project, SignatureStatus } from '../types'; // Added Project, SignatureStatus
import Button from './common/Button';
import Modal from './common/Modal';
import { DocumentTextIcon, CheckCircleIcon, PencilSquareIcon, EyeIcon, ClockIcon, XCircleIcon, PlusCircleIcon, UserCircleIcon as UploaderIcon } from './common/Icons';
import { DOCUMENT_CATEGORY_OPTIONS } from '../constants'; 

interface DocumentManagementProps {
  documents: ProjectDocument[];
  currentUser: User;
  onSignDocument: (documentId: string, userIdToSign: string) => void;
  onAddDocument: (docData: Omit<ProjectDocument, 'id' | 'uploadDate' | 'projectId' | 'uploadedByUserId' | 'requiredSignatures' | 'status' >, file?: File) => void;
  allUsers: User[]; 
  currentProject: Project | null; // Added currentProject
}

const DocumentManagement: React.FC<DocumentManagementProps> = ({ documents, currentUser, onSignDocument, onAddDocument, allUsers, currentProject }) => {
  const [viewingDocument, setViewingDocument] = useState<ProjectDocument | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newDocumentData, setNewDocumentData] = useState<{name: string; description: string; category: DocumentCategory; file: File | null}>({
    name: '',
    description: '',
    category: DocumentCategory.OTHER,
    file: null,
  });

  const getUserName = (userId: string) => allUsers.find(u => u.id === userId)?.name || 'משתמש לא ידוע';

  const getStatusColor = (status: ProjectDocument['status'] | Signature['status']) => {
    if (status === 'חתום במלואו' || status === SignatureStatus.SIGNED) return 'text-green-600 bg-green-50';
    if (status === 'ממתין לחתימות' || status === SignatureStatus.PENDING || status === 'חתום חלקית') return 'text-yellow-600 bg-yellow-50';
    if (status === SignatureStatus.REJECTED) return 'text-red-600 bg-red-50';
    return 'text-slate-600 bg-slate-50';
  };

  const getStatusIcon = (status: ProjectDocument['status'] | Signature['status']) => {
    if (status === 'חתום במלואו' || status === SignatureStatus.SIGNED) return <CheckCircleIcon className="w-4 h-4 text-green-600" />;
    if (status === 'ממתין לחתימות' || status === SignatureStatus.PENDING || status === 'חתום חלקית') return <ClockIcon className="w-4 h-4 text-yellow-600" />;
    if (status === SignatureStatus.REJECTED) return <XCircleIcon className="w-4 h-4 text-red-600" />;
    return <DocumentTextIcon className="w-4 h-4 text-slate-600" />;
  };
  
  const handleSign = (docId: string) => {
      if(currentUser && currentProject) { // Ensure project context
          onSignDocument(docId, currentUser.id);
      }
  };

  const handleUploadModalInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewDocumentData(prev => ({ ...prev, [name]: value as DocumentCategory })); // Cast for category
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewDocumentData(prev => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const handleConfirmUpload = () => {
    if (!newDocumentData.name || !newDocumentData.file || !currentProject) {
      alert("שם מסמך, בחירת קובץ ובחירת פרויקט הם שדות חובה.");
      return;
    }
    onAddDocument(
      { name: newDocumentData.name, description: newDocumentData.description, category: newDocumentData.category },
      newDocumentData.file
    );
    setIsUploadModalOpen(false);
    setNewDocumentData({ name: '', description: '', category: DocumentCategory.OTHER, file: null });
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
        <h3 className="text-xl font-semibold text-slate-700">ניהול מסמכים</h3>
        <Button onClick={() => setIsUploadModalOpen(true)} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
            העלה מסמך חדש
        </Button>
      </div>
      
      {!currentProject ? (
         <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל מסמכים.</p>
      ) : documents.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין מסמכים להצגה.</p>
      ) : (
        <div className="space-y-4">
          {documents.map(doc => {
            const currentUserSignature = doc.requiredSignatures.find(sig => sig.userId === currentUser.id);
            const canCurrentUserSign = currentUserSignature && currentUserSignature.status === SignatureStatus.PENDING;

            return (
              <div key={doc.id} className="border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div className="flex-grow">
                    <h4 className="text-lg font-semibold text-blue-600">{doc.name}</h4>
                    <p className="text-sm text-slate-500">
                        <UploaderIcon className="w-3 h-3 inline mr-1 rtl:ml-1 rtl:mr-0" />
                        הועלה ע"י: {getUserName(doc.uploadedByUserId)} ב-{new Date(doc.uploadDate).toLocaleDateString('he-IL')}
                    </p>
                    {doc.description && <p className="text-sm text-slate-600 mt-1">{doc.description}</p>}
                     <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                        {doc.category && (
                            <span className="flex items-center text-slate-500">
                                <PencilSquareIcon className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0"/>קטגוריה: {doc.category}
                            </span>
                        )}
                        {doc.fileName && (
                            <span className="text-slate-500">שם קובץ: {doc.fileName}</span>
                        )}
                        {doc.fileSize && (
                            <span className="text-slate-500">גודל: {formatFileSize(doc.fileSize)}</span>
                        )}
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-0 flex space-x-2 space-x-reverse self-start">
                    <Button size="sm" variant="ghost" onClick={() => setViewingDocument(doc)} icon={<EyeIcon className="w-4 h-4"/>}>
                      פרטי חתימות
                    </Button>
                    {canCurrentUserSign && (
                      <Button size="sm" variant="primary" onClick={() => handleSign(doc.id)} icon={<PencilSquareIcon className="w-4 h-4"/>}>
                        חתום
                      </Button>
                    )}
                  </div>
                </div>
                <div className={`mt-2 inline-flex items-center space-x-1 space-x-reverse px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                  {getStatusIcon(doc.status)}
                  <span>סטטוס: {doc.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {viewingDocument && (
        <Modal
          isOpen={!!viewingDocument}
          onClose={() => setViewingDocument(null)}
          title={`פרטי חתימות עבור: ${viewingDocument.name}`}
          footerContent={<Button variant="primary" onClick={() => setViewingDocument(null)}>סגור</Button>}
        >
          <div className="space-y-3">
            <p className="text-sm text-slate-600">{viewingDocument.description}</p>
            {viewingDocument.fileUrl && (
                 <a href={viewingDocument.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                    הצג קובץ (דמה)
                </a>
            )}
            <h5 className="text-md font-semibold mt-2">חותמים נדרשים:</h5>
            {viewingDocument.requiredSignatures.length > 0 ? (
                <ul className="space-y-2">
                {viewingDocument.requiredSignatures.map(sig => (
                    <li key={sig.userId} className={`p-2 border rounded-md flex justify-between items-center ${getStatusColor(sig.status)}`}>
                    <div>
                        <span className="font-medium">{getUserName(sig.userId)}</span>
                        {sig.roleAtSigning && <span className="text-xs"> ({sig.roleAtSigning})</span>}
                    </div>
                    <div className="flex items-center space-x-1 space-x-reverse">
                        {getStatusIcon(sig.status)}
                        <span>{sig.status}</span>
                        {sig.signedAt && <span className="text-xs">({new Date(sig.signedAt).toLocaleDateString('he-IL')})</span>}
                    </div>
                    </li>
                ))}
                </ul>
            ) : (
                <p className="text-sm text-slate-500">אין חתימות נדרשות למסמך זה.</p>
            )}
          </div>
        </Modal>
      )}

       {isUploadModalOpen && currentProject && (
        <Modal
            isOpen={isUploadModalOpen}
            onClose={() => setIsUploadModalOpen(false)}
            title="העלאת מסמך חדש"
            footerContent={
                <>
                    <Button variant="ghost" onClick={() => setIsUploadModalOpen(false)}>ביטול</Button>
                    <Button variant="primary" onClick={handleConfirmUpload} icon={<PlusCircleIcon />}>העלה מסמך</Button>
                </>
            }
        >
            <form className="space-y-4">
                <div>
                    <label htmlFor="docName" className="block text-sm font-medium text-slate-700">שם המסמך</label>
                    <input type="text" name="name" id="docName" value={newDocumentData.name} onChange={handleUploadModalInputChange} required
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="docDescription" className="block text-sm font-medium text-slate-700">תיאור</label>
                    <textarea name="description" id="docDescription" value={newDocumentData.description} onChange={handleUploadModalInputChange} rows={2}
                                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="docCategory" className="block text-sm font-medium text-slate-700">קטגוריה</label>
                    <select name="category" id="docCategory" value={newDocumentData.category} onChange={handleUploadModalInputChange}
                            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                        {DOCUMENT_CATEGORY_OPTIONS.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="docFile" className="block text-sm font-medium text-slate-700">בחר קובץ</label>
                    <input type="file" name="file" id="docFile" onChange={handleFileChange} required
                            className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
                    {newDocumentData.file && <p className="text-xs text-slate-500 mt-1">נבחר: {newDocumentData.file.name} ({formatFileSize(newDocumentData.file.size)})</p>}
                </div>
            </form>
        </Modal>
       )}
    </div>
  );
};

export default DocumentManagement;
