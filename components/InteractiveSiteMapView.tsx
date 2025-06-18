import React from 'react';
import { MapIcon } from './common/Icons'; // Assuming MapIcon exists or is similar to MapPinIcon

const InteractiveSiteMapView: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg text-center">
      <MapIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
      <h3 className="text-2xl font-semibold text-slate-800 mb-3">מפת אתר אינטראקטיבית</h3>
      <p className="text-slate-600 max-w-md mx-auto">
        אזור זה מיועד להצגת מפה אינטראקטיבית של אתר הבנייה.
        בעתיד, תוכלו לנווט ויזואלית בין קומות ואזורים שונים בפרויקט, לראות מידע רלוונטי, מיקום תקלות, התקדמות עבודות ועוד.
      </p>
      <p className="text-sm text-slate-400 mt-4">
        (פונקציונליות זו בפיתוח ותהיה זמינה בעדכונים הבאים)
      </p>
    </div>
  );
};

export default InteractiveSiteMapView;
