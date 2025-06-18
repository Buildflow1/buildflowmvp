
import React, { useState } from 'react';
import { User } from '../types';
import Button from './common/Button';
import { BuildingIcon, EnvelopeIcon, LockClosedIcon, GoogleIcon, AppleIcon, MicrosoftIcon, FacebookIcon } from './common/Icons';

interface LoginPageProps {
  onLogin: (user: User) => void;
  users: User[]; // MOCK_USERS will be passed here
  isLoading: boolean;
  error: string | null;
  projectsCount: number;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, users, isLoading, error: initialError, projectsCount }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pageError, setPageError] = useState<string | null>(initialError);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPageError(null); // Clear previous page-specific errors
    if (!username.trim()) {
      setPageError('יש להזין שם משתמש.');
      return;
    }
    // Simulate login: find user by name (username). Password is not checked for this demo.
    const foundUser = users.find(user => user.name.toLowerCase() === username.toLowerCase().trim());

    if (foundUser) {
      onLogin(foundUser);
    } else {
      setPageError('שם משתמש או סיסמה שגויים. נסה את שמות המשתמשים הקיימים במערכת (למשל "ישראל ישראלי").');
    }
  };
  
  const handleSocialLogin = (provider: string) => {
    // Placeholder for actual social login logic
    setPageError(`התחברות עם ${provider} אינה מיושמת עדיין בדמו זה.`);
    // In a real app, this would initiate OAuth flow.
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700 p-4">
      <div className="bg-white p-8 sm:p-10 rounded-xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <BuildingIcon className="w-16 h-16 text-blue-600 mx-auto mb-3" />
          <h1 className="text-3xl font-bold text-slate-800">מנהל בנייה חכם</h1>
          <p className="text-slate-600 mt-1">
            {projectsCount > 0
              ? "התחבר כדי לנהל ולעקוב אחר התקדמות הפרויקט"
              : "התחבר כדי ליצור את הפרויקט הראשון שלך"}
          </p>
        </div>

        {(pageError || initialError) && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-400 rounded-md text-center text-sm">
            {pageError || initialError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1">
              שם משתמש או אימייל
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <EnvelopeIcon className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-700"
                placeholder="לדוגמה: ישראל ישראלי"
                disabled={isLoading}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                סיסמה
              </label>
              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500" onClick={(e) => { e.preventDefault(); setPageError("שחזור סיסמה אינו מיושם בדמו זה."); }}>
                  שכחתי סיסמה
                </a>
              </div>
            </div>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockClosedIcon className="h-5 w-5 text-slate-400" />
                </div>
                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-700"
                    placeholder="סיסמה (כל ערך יעבוד בדמו)"
                    disabled={isLoading}
                />
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className="w-full">
            {isLoading ? 'מתחבר...' : 'התחבר'}
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-500">או התחבר באמצעות</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3">
             <Button
                type="button"
                variant="ghost"
                onClick={() => handleSocialLogin('Google')}
                className="w-full flex items-center justify-center py-2.5 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                icon={<GoogleIcon />}
            >
                התחבר עם Google
            </Button>
             <Button
                type="button"
                variant="ghost"
                onClick={() => handleSocialLogin('Apple')}
                className="w-full flex items-center justify-center py-2.5 bg-black text-white rounded-md shadow-sm text-sm font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                icon={<AppleIcon className="text-white"/>}
            >
                התחבר עם Apple
            </Button>
             <Button
                type="button"
                variant="ghost"
                onClick={() => handleSocialLogin('Microsoft')}
                className="w-full flex items-center justify-center py-2.5 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                icon={<MicrosoftIcon />}
            >
                התחבר עם Microsoft
            </Button>
             <Button
                type="button"
                variant="ghost"
                onClick={() => handleSocialLogin('Facebook')}
                className="w-full flex items-center justify-center py-2.5 bg-blue-600 text-white rounded-md shadow-sm text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-700"
                icon={<FacebookIcon className="text-white" />}
            >
                התחבר עם Facebook
            </Button>
          </div>
        </div>
        
        <p className="mt-8 text-center text-sm text-slate-600">
            אין לך חשבון?{' '}
            <a href="#" className="font-medium text-blue-600 hover:text-blue-500" onClick={(e) => { e.preventDefault(); setPageError("הרשמה אינה מיושמת בדמו זה."); }}>
            הרשם
            </a>
        </p>
         <p className="mt-4 text-xs text-slate-400 text-center">
          הערה: התחברות באמצעות שם משתמש וסיסמה מדמה כניסה עם משתמש קיים. אפשרויות התחברות חברתיות הן להמחשה ויזואלית בלבד.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
