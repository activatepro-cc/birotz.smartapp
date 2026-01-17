
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home as HomeIcon, Briefcase, FileText, MessageSquare, Map as MapIcon, UserCircle, Users } from 'lucide-react';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobBoard from './pages/JobBoard';
import CVBuilder from './pages/CVBuilder';
import InterviewPrep from './pages/InterviewPrep';
import BureauMap from './pages/BureauMap';
import DocumentScanner from './pages/DocumentScanner';
import Profile from './pages/Profile';
import SalaryCalculator from './pages/SalaryCalculator';
import SocialAid from './pages/SocialAid';
import Transport from './pages/Transport';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login'; // Import Login Page
import { AppRoute } from './types';

// Mobile Bottom Navigation
const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide nav on Admin Dashboard
  if (location.pathname === '/admin') return null;

  const navItems = [
    { id: AppRoute.HOME, icon: HomeIcon, label: 'Home', path: '/' },
    { id: AppRoute.JOB_BOARD, icon: Users, label: 'Berza', path: '/board' }, 
    { id: AppRoute.INTERVIEW, icon: MessageSquare, label: 'Info', path: '/interview' },
    { id: AppRoute.MAP, icon: MapIcon, label: 'Mapa', path: '/map' },
    { id: AppRoute.PROFILE, icon: UserCircle, label: 'Profil', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 pb-safe flex justify-between items-center z-40 max-w-md mx-auto print:hidden">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center w-14 transition-colors ${
              isActive ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

const AppContent = () => {
  const navigate = useNavigate();

  const handleNavigate = (route: AppRoute) => {
    switch (route) {
      case AppRoute.HOME: navigate('/'); break;
      case AppRoute.JOBS: navigate('/jobs'); break;
      case AppRoute.JOB_BOARD: navigate('/board'); break;
      case AppRoute.CV_BUILDER: navigate('/cv'); break;
      case AppRoute.INTERVIEW: navigate('/interview'); break;
      case AppRoute.MAP: navigate('/map'); break;
      case AppRoute.DOCS: navigate('/docs'); break;
      case AppRoute.PROFILE: navigate('/profile'); break;
      case AppRoute.SALARY: navigate('/salary'); break;
      case AppRoute.SOCIAL_AID: navigate('/social-aid'); break;
      case AppRoute.TRANSPORT: navigate('/transport'); break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-md bg-white shadow-2xl min-h-screen relative overflow-hidden">
        <Routes>
          <Route path="/" element={<Home navigate={handleNavigate} />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/board" element={<JobBoard />} />
          <Route path="/cv" element={<CVBuilder />} />
          <Route path="/interview" element={<InterviewPrep />} />
          <Route path="/map" element={<BureauMap />} />
          <Route path="/docs" element={<DocumentScanner />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/salary" element={<SalaryCalculator />} />
          <Route path="/social-aid" element={<SocialAid />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <BottomNav />
      </div>
    </div>
  );
};

const MainLayout = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('currentUser');
    if (user) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: any) => {
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setIsAuthenticated(true);
  };

  if (loading) return null; // Or a splash screen

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return <AppContent />;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <MainLayout />
    </HashRouter>
  );
};

export default App;
