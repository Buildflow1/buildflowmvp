
import React, { useState } from 'react';
import { DeliveryRequest, User, UserRole, DeliveryStatus, Project } from '../types'; // Added Project
import { DELIVERY_STATUS_OPTIONS, MOCK_USERS } from '../constants'; 
import Button from './common/Button';
import Modal from './common/Modal';
import { TruckIcon, PlusCircleIcon, PencilSquareIcon, EyeIcon } from './common/Icons';

interface DeliveryCoordinationViewProps {
  deliveryRequests: DeliveryRequest[];
  onAddDeliveryRequest: (requestData: Omit<DeliveryRequest, 'id' | 'projectId' | 'createdByUseriD'>) => void;
  onUpdateDeliveryRequest: (requestData: DeliveryRequest) => void;
  currentUser: User;
  allUsers: User[];
  currentProject: Project | null; // Changed from projectId to currentProject
}

const DeliveryCoordinationView: React.FC<DeliveryCoordinationViewProps> = ({
  deliveryRequests, onAddDeliveryRequest, onUpdateDeliveryRequest, currentUser, allUsers, currentProject
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState<DeliveryRequest | null>(null);
  const [viewingRequest, setViewingRequest] = useState<DeliveryRequest | null>(null);

  const initialRequestState: Omit<DeliveryRequest, 'id' | 'projectId' | 'createdByUseriD'> = {
    materialName: '',
    quantity: 1,
    unit: 'יחידות',
    supplierNameOrId: '',
    requestedDeliveryDate: new Date().toISOString().split('T')[0],
    status: DeliveryStatus.REQUEST_SENT,
    notes: '',
  };
  const [newRequestData, setNewRequestData] = useState(initialRequestState);

  const suppliers = allUsers.filter(u => u.role === UserRole.SUPPLIER);

  const handleOpenModal = (request?: DeliveryRequest) => {
    if (!currentProject) return;
    if (request) {
      setEditingRequest(request);
      setNewRequestData({
        materialName: request.materialName,
        quantity: request.quantity,
        unit: request.unit,
        supplierNameOrId: request.supplierNameOrId,
        requestedDeliveryDate: new Date(request.requestedDeliveryDate).toISOString().split('T')[0],
        status: request.status,
        notes: request.notes || '',
        confirmedDeliveryDate: request.confirmedDeliveryDate ? new Date(request.confirmedDeliveryDate).toISOString().split('T')[0] : undefined,
        actualDeliveryDate: request.actualDeliveryDate ? new Date(request.actualDeliveryDate).toISOString().split('T')[0] : undefined,
        invoiceNumber: request.invoiceNumber || '',
      });
    } else {
      setEditingRequest(null);
      setNewRequestData(initialRequestState);
    }
    setIsModalOpen(true);
    setViewingRequest(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRequest(null);
    setNewRequestData(initialRequestState);
    setViewingRequest(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setNewRequestData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : value }));
  };

  const handleSubmitRequest = () => {
    if (!newRequestData.materialName || newRequestData.quantity <= 0 || !newRequestData.supplierNameOrId || !currentProject) {
      alert("שם חומר, כמות תקינה, בחירת ספק ובחירת פרויקט הם שדות חובה.");
      return;
    }
    if (editingRequest) {
      onUpdateDeliveryRequest({ ...editingRequest, ...newRequestData });
    } else {
      onAddDeliveryRequest(newRequestData);
    }
    handleCloseModal();
  };

  const getStatusColor = (status: DeliveryStatus) => {
    switch (status) {
      case DeliveryStatus.REQUEST_SENT: return 'bg-blue-100 text-blue-700';
      case DeliveryStatus.PENDING_SUPPLIER_APPROVAL: return 'bg-yellow-100 text-yellow-700';
      case DeliveryStatus.APPROVED: return 'bg-teal-100 text-teal-700';
      case DeliveryStatus.IN_TRANSIT: return 'bg-indigo-100 text-indigo-700';
      case DeliveryStatus.RECEIVED_ON_SITE: return 'bg-green-100 text-green-700';
      case DeliveryStatus.REJECTED:
      case DeliveryStatus.CANCELLED: return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getSupplierDisplay = (supplierNameOrId: string) => {
    const supplierUser = suppliers.find(s => s.id === supplierNameOrId);
    return supplierUser ? supplierUser.name : supplierNameOrId;
  }
  
  const canManageDeliveries = currentUser.role === UserRole.PROJECT_MANAGER || currentUser.role === UserRole.FOREMAN;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-slate-700 flex items-center">
          <TruckIcon className="w-6 h-6 mr-2 rtl:ml-2 rtl:mr-0 text-blue-500" />
          תיאום משלוחים לאתר
        </h3>
        {canManageDeliveries && (
            <Button onClick={() => handleOpenModal()} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
            צור בקשת משלוח
            </Button>
        )}
      </div>
      
      {!currentProject ? (
        <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל בקשות משלוח.</p>
      ) : deliveryRequests.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין בקשות משלוח רשומות.</p>
      ) : (
        <div className="space-y-3">
          {deliveryRequests.map(req => (
            <div key={req.id} className={`border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow ${getStatusColor(req.status).split(' ')[0]}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-md font-semibold text-blue-700">{req.materialName} - {req.quantity} {req.unit}</h4>
                  <p className="text-sm text-slate-600">ספק: {getSupplierDisplay(req.supplierNameOrId)}</p>
                  <p className="text-xs text-slate-500">תאריך מבוקש: {new Date(req.requestedDeliveryDate).toLocaleDateString('he-IL')}</p>
                  {req.confirmedDeliveryDate && <p className="text-xs text-teal-600 font-medium">תאריך מאושר: {new Date(req.confirmedDeliveryDate).toLocaleDateString('he-IL')}</p>}
                   <span className={`mt-1 inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>{req.status}</span>
                </div>
                 <div className="flex space-x-1 space-x-reverse rtl:space-x-reverse">
                    <Button size="sm" variant="ghost" onClick={() => setViewingRequest(req)} icon={<EyeIcon className="w-4 h-4" />} aria-label="הצג פרטי בקשה"><></></Button>
                    {canManageDeliveries && req.status !== DeliveryStatus.RECEIVED_ON_SITE && req.status !== DeliveryStatus.CANCELLED && (
                        <Button size="sm" variant="ghost" onClick={() => handleOpenModal(req)} icon={<PencilSquareIcon className="w-4 h-4" />} aria-label="ערוך בקשה"><></></Button>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {(isModalOpen || viewingRequest) && currentProject && (
        <Modal
          isOpen={isModalOpen || !!viewingRequest}
          onClose={handleCloseModal}
          title={editingRequest ? 'עריכת בקשת משלוח' : (viewingRequest ? 'פרטי בקשת משלוח' : 'יצירת בקשת משלוח חדשה')}
          footerContent={
            <>
              <Button variant="ghost" onClick={handleCloseModal}>ביטול</Button>
              {!viewingRequest && canManageDeliveries &&(
                <Button variant="primary" onClick={handleSubmitRequest} icon={editingRequest ? <PencilSquareIcon /> : <PlusCircleIcon />}>
                  {editingRequest ? 'שמור שינויים' : 'שלח בקשה'}
                </Button>
              )}
            </>
          }
        >
            {viewingRequest && !isModalOpen ? ( 
                 <div className="space-y-3 text-sm">
                    <p><strong>חומר:</strong> {viewingRequest.materialName}</p>
                    <p><strong>כמות:</strong> {viewingRequest.quantity} {viewingRequest.unit}</p>
                    <p><strong>ספק:</strong> {getSupplierDisplay(viewingRequest.supplierNameOrId)}</p>
                    <p><strong>תאריך מבוקש:</strong> {new Date(viewingRequest.requestedDeliveryDate).toLocaleDateString('he-IL')}</p>
                    <p><strong>סטטוס:</strong> <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(viewingRequest.status)}`}>{viewingRequest.status}</span></p>
                    {viewingRequest.confirmedDeliveryDate && <p><strong>תאריך מאושר:</strong> {new Date(viewingRequest.confirmedDeliveryDate).toLocaleDateString('he-IL')}</p>}
                    {viewingRequest.actualDeliveryDate && <p><strong>תאריך קבלה בפועל:</strong> {new Date(viewingRequest.actualDeliveryDate).toLocaleDateString('he-IL')}</p>}
                    {viewingRequest.notes && <p><strong>הערות:</strong> {viewingRequest.notes}</p>}
                    {viewingRequest.invoiceNumber && <p><strong>מספר חשבונית:</strong> {viewingRequest.invoiceNumber}</p>}
                    <p><strong>נוצר ע"י:</strong> {allUsers.find(u=>u.id === viewingRequest.createdByUseriD)?.name || 'לא ידוע'}</p>
                 </div>
            ) : ( 
                <form className="space-y-4 text-sm">
                    <div>
                    <label className="block font-medium">שם החומר</label>
                    <input type="text" name="materialName" value={newRequestData.materialName} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block font-medium">כמות</label>
                        <input type="number" name="quantity" min="1" value={newRequestData.quantity} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                    <div>
                        <label className="block font-medium">יחידת מידה</label>
                        <input type="text" name="unit" value={newRequestData.unit} onChange={handleInputChange} required placeholder="לדוגמה: מטר קוב, טון, יחידות" className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                    </div>
                    <div>
                    <label className="block font-medium">ספק</label>
                    <select name="supplierNameOrId" value={newRequestData.supplierNameOrId} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md">
                        <option value="">בחר ספק מרשימה או הקלד שם</option>
                        {suppliers.map(sup => <option key={sup.id} value={sup.id}>{sup.name}</option>)}
                    </select>
                    <input type="text" name="supplierNameOrId" value={newRequestData.supplierNameOrId} onChange={handleInputChange} placeholder="או הקלד שם ספק ידנית" className="mt-1 block w-full p-2 border rounded-md text-xs"/>
                    </div>
                    <div>
                    <label className="block font-medium">תאריך משלוח מבוקש</label>
                    <input type="date" name="requestedDeliveryDate" value={newRequestData.requestedDeliveryDate} onChange={handleInputChange} required className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                    {editingRequest && ( 
                        <>
                            <div>
                                <label className="block font-medium">סטטוס</label>
                                <select name="status" value={newRequestData.status} onChange={handleInputChange} className="mt-1 block w-full p-2 border rounded-md">
                                    {DELIVERY_STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block font-medium">תאריך משלוח מאושר (אם רלוונטי)</label>
                                <input type="date" name="confirmedDeliveryDate" value={newRequestData.confirmedDeliveryDate || ''} onChange={handleInputChange} className="mt-1 block w-full p-2 border rounded-md"/>
                            </div>
                            <div>
                                <label className="block font-medium">תאריך קבלה בפועל (אם רלוונטי)</label>
                                <input type="date" name="actualDeliveryDate" value={newRequestData.actualDeliveryDate || ''} onChange={handleInputChange} className="mt-1 block w-full p-2 border rounded-md"/>
                            </div>
                             <div>
                                <label className="block font-medium">מספר חשבונית (אם רלוונטי)</label>
                                <input type="text" name="invoiceNumber" value={newRequestData.invoiceNumber || ''} onChange={handleInputChange} className="mt-1 block w-full p-2 border rounded-md"/>
                            </div>
                        </>
                    )}
                    <div>
                    <label className="block font-medium">הערות (אופציונלי)</label>
                    <textarea name="notes" value={newRequestData.notes} onChange={handleInputChange} rows={2} className="mt-1 block w-full p-2 border rounded-md"/>
                    </div>
                </form>
            )}
        </Modal>
      )}
    </div>
  );
};

export default DeliveryCoordinationView;