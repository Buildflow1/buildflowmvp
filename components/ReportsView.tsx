
import React, { useState } from 'react';
import { ProjectReport, ReportType, User, Project } from '../types'; // Added Project
import Button from './common/Button';
import Modal from './common/Modal';
import { ArchiveBoxIcon, PlusCircleIcon, EyeIcon, UserCircleIcon as GeneratorIcon } from './common/Icons';

interface ReportsViewProps {
  reports: ProjectReport[];
  onGenerateReport: (reportType: ReportType, title: string) => void;
  currentProject: Project | null; // Changed from projectId to currentProject
  allUsers: User[];
}

const ReportsView: React.FC<ReportsViewProps> = ({ reports, onGenerateReport, currentProject, allUsers }) => {
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [newReportData, setNewReportData] = useState<{ type: ReportType; title: string }>({
    type: 'שבועי',
    title: '',
  });
  const [viewingReport, setViewingReport] = useState<ProjectReport | null>(null);

  const getUserName = (userId?: string) => {
    if (!userId) return 'מערכת';
    return allUsers.find(u => u.id === userId)?.name || 'משתמש לא ידוע';
  }

  const handleGenerateReport = () => {
    if (!currentProject) {
        alert("יש לבחור פרויקט לפני הפקת דוח.");
        return;
    }
    const title = newReportData.title || `דוח ${newReportData.type} אוטומטי - ${new Date().toLocaleDateString('he-IL')}`;
    onGenerateReport(newReportData.type, title);
    setIsGenerateModalOpen(false);
    setNewReportData({ type: 'שבועי', title: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-slate-700">דוחות פרויקט</h3>
        <Button onClick={() => setIsGenerateModalOpen(true)} variant="primary" icon={<PlusCircleIcon />} disabled={!currentProject}>
          הפק דוח חדש (דמה)
        </Button>
      </div>

      {!currentProject ? (
        <p className="text-slate-500 text-center py-8">יש לבחור פרויקט כדי לנהל דוחות.</p>
      ) : reports.length === 0 ? (
        <p className="text-slate-500 text-center py-8">אין דוחות להצגה.</p>
      ) : (
        <div className="space-y-3">
          {reports.sort((a,b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime()).map(report => (
            <div key={report.id} className="border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600">{report.title}</h4>
                  <p className="text-sm text-slate-500">סוג: {report.reportType}</p>
                  <p className="text-xs text-slate-500">
                    <GeneratorIcon className="w-3 h-3 inline mr-1 rtl:ml-1 rtl:mr-0" />
                    נוצר ע"י: {getUserName(report.generatedByUserId)} ב-{new Date(report.generatedAt).toLocaleString('he-IL')}
                  </p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => setViewingReport(report)} icon={<EyeIcon className="w-4 h-4"/>} className="mt-2 sm:mt-0">
                  הצג דוח
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isGenerateModalOpen && currentProject && (
        <Modal
          isOpen={isGenerateModalOpen}
          onClose={() => setIsGenerateModalOpen(false)}
          title="הפקת דוח חדש (דמה)"
          footerContent={
            <>
              <Button variant="ghost" onClick={() => setIsGenerateModalOpen(false)}>ביטול</Button>
              <Button variant="primary" onClick={handleGenerateReport} icon={<PlusCircleIcon />}>הפק</Button>
            </>
          }
        >
          <form className="space-y-4">
            <div>
              <label htmlFor="reportType" className="block text-sm font-medium text-slate-700">סוג דוח</label>
              <select
                name="type"
                id="reportType"
                value={newReportData.type}
                onChange={(e) => setNewReportData(prev => ({ ...prev, type: e.target.value as ReportType }))}
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="יומי">יומי</option>
                <option value="שבועי">שבועי</option>
                <option value="חודשי">חודשי</option>
                <option value="סיכום שלב">סיכום שלב</option>
              </select>
            </div>
            <div>
              <label htmlFor="reportTitle" className="block text-sm font-medium text-slate-700">כותרת דוח (אופציונלי)</label>
              <input
                type="text"
                name="title"
                id="reportTitle"
                value={newReportData.title}
                onChange={(e) => setNewReportData(prev => ({ ...prev, title: e.target.value }))}
                placeholder={`דוח ${newReportData.type} - ${new Date().toLocaleDateString('he-IL')}`}
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
             <p className="text-xs text-slate-500">זהו כלי להפקת דוח דמה. התוכן יווצר אוטומטית.</p>
          </form>
        </Modal>
      )}

      {viewingReport && (
        <Modal
            isOpen={!!viewingReport}
            onClose={() => setViewingReport(null)}
            title={viewingReport.title}
            footerContent={<Button variant="primary" onClick={() => setViewingReport(null)}>סגור</Button>}
        >
            <div className="space-y-2 prose prose-sm max-w-none text-slate-700" style={{ whiteSpace: 'pre-wrap' }}>
                <p><strong>סוג דוח:</strong> {viewingReport.reportType}</p>
                <p><strong>נוצר בתאריך:</strong> {new Date(viewingReport.generatedAt).toLocaleString('he-IL')}</p>
                <p><strong>נוצר על ידי:</strong> {getUserName(viewingReport.generatedByUserId)}</p>
                {viewingReport.coveredPeriodStart && viewingReport.coveredPeriodEnd && (
                    <p><strong>תקופה מכוסה:</strong> {new Date(viewingReport.coveredPeriodStart).toLocaleDateString('he-IL')} - {new Date(viewingReport.coveredPeriodEnd).toLocaleDateString('he-IL')}</p>
                )}
                <hr className="my-3"/>
                <h5 className="font-semibold">תוכן הדוח:</h5>
                <div>{viewingReport.content}</div>
            </div>
        </Modal>
      )}
    </div>
  );
};

export default ReportsView;