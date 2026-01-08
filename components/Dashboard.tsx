
import React from 'react';
import { AppData, Attendance } from '../types';
import { LayoutDashboard, Users, TrendingUp, Star, ArrowLeft } from 'lucide-react';

interface DashboardProps {
  data: AppData;
  onBack?: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, onBack }) => {
  const today = new Date().toISOString().split('T')[0];
  const todayAttendances = data.attendances.filter(a => a.date === today);
  
  const todayTotal = todayAttendances.reduce((acc, curr) => acc + curr.price, 0);
  
  // Calculate most frequent service
  const serviceCounts: Record<string, number> = {};
  todayAttendances.forEach(a => {
    serviceCounts[a.serviceId] = (serviceCounts[a.serviceId] || 0) + 1;
  });
  
  let mostPerformedService = 'Nenhum';
  let maxCount = 0;
  Object.entries(serviceCounts).forEach(([id, count]) => {
    if (count > maxCount) {
      maxCount = count;
      const service = data.services.find(s => s.id === id);
      mostPerformedService = service ? service.name : 'Desconhecido';
    }
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header Premium */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-orange-100 flex items-center gap-4">
        <button 
          onClick={onBack} 
          className="p-2 hover:bg-orange-50 rounded-full transition-colors text-gray-400"
          aria-label="Voltar"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-[#3E2723]">MM-Cabeleireiro</h1>
          <p className="text-gray-500 text-sm">{new Date().toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl afro-gradient h-48 flex items-center p-8 text-white shadow-lg">
        <div className="z-10 relative">
          <h2 className="text-3xl font-bold mb-2">Bem-vinda de volta</h2>
          <p className="text-orange-100 opacity-90 max-w-[200px] leading-tight">Estilo, cultura e profissionalismo em cada detalhe.</p>
        </div>
        {/* Abstract Stylized Shape as Image Proxy */}
        <div className="absolute right-[-20px] bottom-[-20px] opacity-20">
           <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="100" fill="white"/>
            <path d="M100 0C44.7715 0 0 44.7715 0 100C0 155.228 44.7715 200 100 200C155.228 200 200 155.228 200 100C200 44.7715 155.228 0 100 0ZM100 180C55.8172 180 20 144.183 20 100C20 55.8172 55.8172 20 100 20C144.183 20 180 55.8172 180 100C180 144.183 144.183 180 100 180Z" fill="#D4AF37"/>
           </svg>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-orange-800 transition-all duration-300 hover:scale-[1.02] hover:shadow-md cursor-default">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Atendimentos Hoje</span>
            <Users size={20} className="text-orange-800" />
          </div>
          <p className="text-3xl font-bold text-gray-800">{todayAttendances.length}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-amber-500 transition-all duration-300 hover:scale-[1.02] hover:shadow-md cursor-default">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Faturado</span>
            <TrendingUp size={20} className="text-amber-500" />
          </div>
          <p className="text-3xl font-bold text-gray-800">{todayTotal.toLocaleString()} <span className="text-sm font-normal text-gray-500">Kz</span></p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-brown-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-md cursor-default">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mais Realizado</span>
            <Star size={20} className="text-brown-900" />
          </div>
          <p className="text-lg font-bold text-gray-800 truncate">{mostPerformedService}</p>
          <p className="text-xs text-gray-400 mt-1">{maxCount} vezes hoje</p>
        </div>
      </div>

      {/* Daily Highlight */}
      <div className="bg-[#FFF8E1] p-4 rounded-2xl border border-amber-200 flex items-center space-x-3">
        <div className="bg-amber-500 p-2 rounded-full">
           <Star size={16} className="text-white" />
        </div>
        <p className="text-amber-900 font-medium text-sm">
          {todayAttendances.length > 5 ? 'O salão está com um desempenho excelente hoje!' : 'Bom desempenho hoje. Continue o bom trabalho!'}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
