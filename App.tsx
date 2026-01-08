
import React, { useState, useEffect } from 'react';
import { View, AppData, Attendance } from './types';
import { loadData, saveData } from './utils/storage';
import Dashboard from './components/Dashboard';
import ServiceForm from './components/ServiceForm';
import History from './components/History';
import Settings from './components/Settings';
import { Home, PlusSquare, History as HistoryIcon, Settings as SettingsIcon, LayoutGrid } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<AppData>(loadData());
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [viewHistory, setViewHistory] = useState<View[]>([]);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const navigateTo = (newView: View) => {
    if (newView !== activeView) {
      setViewHistory(prev => [...prev, activeView]);
      setActiveView(newView);
    }
  };

  const handleBack = () => {
    if (viewHistory.length > 0) {
      const prevView = viewHistory[viewHistory.length - 1];
      setViewHistory(prev => prev.slice(0, -1));
      setActiveView(prevView);
    } else {
      setActiveView('dashboard');
    }
  };

  const handleSaveAttendance = (attendance: Attendance) => {
    setData(prev => ({
      ...prev,
      attendances: [...prev.attendances, attendance]
    }));
  };

  const updateGlobalData = (newData: AppData) => {
    setData(newData);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard data={data} onBack={handleBack} />;
      case 'register':
        return <ServiceForm data={data} onSave={handleSaveAttendance} onCancel={() => setActiveView('dashboard')} />;
      case 'history':
        return <History data={data} />;
      case 'settings':
        return <Settings data={data} onUpdateData={updateGlobalData} />;
      default:
        return <Dashboard data={data} onBack={handleBack} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      <main className="max-w-md mx-auto px-5 pt-6">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-orange-100 px-6 py-4 flex justify-between items-center max-w-md mx-auto rounded-t-[32px] shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
        <NavButton 
          active={activeView === 'dashboard'} 
          onClick={() => navigateTo('dashboard')} 
          icon={<Home size={24} />} 
          label="Início" 
        />
        <NavButton 
          active={activeView === 'register'} 
          onClick={() => navigateTo('register')} 
          icon={<PlusSquare size={24} />} 
          label="Novo" 
        />
        <NavButton 
          active={activeView === 'history'} 
          onClick={() => navigateTo('history')} 
          icon={<HistoryIcon size={24} />} 
          label="Histórico" 
        />
        <NavButton 
          active={activeView === 'settings'} 
          onClick={() => navigateTo('settings')} 
          icon={<SettingsIcon size={24} />} 
          label="Definições" 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center space-y-1 transition-all duration-200 ${active ? 'text-orange-800 scale-110' : 'text-gray-400'}`}
  >
    <div className={`${active ? 'bg-orange-100 p-2 rounded-xl' : 'p-2'}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-bold uppercase tracking-widest ${active ? 'opacity-100' : 'opacity-0'}`}>
      {label}
    </span>
  </button>
);

export default App;
