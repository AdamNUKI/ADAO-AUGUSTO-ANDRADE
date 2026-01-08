
import React from 'react';
import { AppData } from '../types';
import { Clock, Tag, CreditCard } from 'lucide-react';

interface HistoryProps {
  data: AppData;
}

const History: React.FC<HistoryProps> = ({ data }) => {
  const sortedAttendances = [...data.attendances].sort((a, b) => {
    return new Date(`${b.date}T${b.time}`).getTime() - new Date(`${a.date}T${a.time}`).getTime();
  });

  if (sortedAttendances.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <p>Nenhum registo encontrado.</p>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <h2 className="text-xl font-bold mb-6">Histórico de Atendimentos</h2>
      
      <div className="space-y-4 relative">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

        {sortedAttendances.map((a, idx) => {
          const service = data.services.find(s => s.id === a.serviceId);
          const category = data.categories.find(c => c.id === a.categoryId);
          
          return (
            <div key={a.id} className="relative pl-10">
              {/* Dot */}
              <div className="absolute left-2.5 top-5 w-3 h-3 rounded-full bg-orange-800 border-2 border-white"></div>
              
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-orange-800 bg-orange-50 px-2 py-1 rounded">{category?.name}</span>
                  <div className="flex items-center text-xs text-gray-400">
                    <Clock size={12} className="mr-1" />
                    {a.time} • {new Date(a.date).toLocaleDateString('pt-PT')}
                  </div>
                </div>
                
                <h4 className="font-bold text-gray-800 mb-1">{service?.name}</h4>
                <div className="flex items-center text-lg font-bold text-gray-900">
                  <CreditCard size={16} className="mr-2 text-gray-400" />
                  {a.price.toLocaleString()} Kz
                </div>
                
                {a.note && (
                  <p className="mt-2 text-sm text-gray-500 italic border-t pt-2 border-gray-50">
                    "{a.note}"
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default History;
