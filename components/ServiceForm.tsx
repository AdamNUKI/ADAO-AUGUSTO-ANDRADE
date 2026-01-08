
import React, { useState, useEffect } from 'react';
import { AppData, Attendance } from '../types';
import { CheckCircle, ArrowLeft } from 'lucide-react';

interface ServiceFormProps {
  data: AppData;
  onSave: (attendance: Attendance) => void;
  onCancel: () => void;
}

const ServiceForm: React.FC<ServiceFormProps> = ({ data, onSave, onCancel }) => {
  const [categoryId, setCategoryId] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredServices = data.services.filter(s => s.categoryId === categoryId);

  const handleServiceChange = (id: string) => {
    setServiceId(id);
    const service = data.services.find(s => s.id === id);
    if (service) {
      setPrice(service.defaultPrice);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId || !serviceId) return;

    const now = new Date();
    const newAttendance: Attendance = {
      id: Date.now().toString(),
      categoryId,
      serviceId,
      price,
      note,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
    };

    onSave(newAttendance);
    setShowSuccess(true);
    setTimeout(() => {
      onCancel();
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="bg-green-100 p-4 rounded-full animate-bounce">
          <CheckCircle size={48} className="text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-800">Registado com Sucesso!</h3>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="flex items-center space-x-3 mb-6">
        <button onClick={onCancel} className="p-2 bg-gray-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold">Novo Atendimento</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-3xl shadow-sm">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Categoria</label>
          <select 
            required
            className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-orange-800"
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              setServiceId('');
              setPrice(0);
            }}
          >
            <option value="">Selecionar Categoria</option>
            {data.categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {categoryId && (
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Serviço</label>
            <select 
              required
              className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-orange-800"
              value={serviceId}
              onChange={(e) => handleServiceChange(e.target.value)}
            >
              <option value="">Selecionar Serviço</option>
              {filteredServices.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        )}

        {serviceId && (
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Preço (Kz)</label>
            <input 
              type="number" 
              required
              className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-orange-800 font-bold text-lg"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Observações (Opcional)</label>
          <textarea 
            className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-orange-800 h-24"
            placeholder="Ex: Cliente preferiu tranças mais finas"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <button 
          type="submit"
          disabled={!serviceId}
          className="w-full py-5 rounded-2xl afro-gradient text-white font-bold shadow-lg shadow-orange-900/20 active:scale-95 transition-transform disabled:opacity-50"
        >
          Confirmar Atendimento
        </button>
      </form>
    </div>
  );
};

export default ServiceForm;
