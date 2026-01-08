
import React from 'react';
import { AppData, Category, Service } from '../types';
import { Download, PlusCircle, Trash2, Settings as SettingsIcon } from 'lucide-react';
import { exportToCSV } from '../utils/storage';

interface SettingsProps {
  data: AppData;
  onUpdateData: (data: AppData) => void;
}

const Settings: React.FC<SettingsProps> = ({ data, onUpdateData }) => {
  const handleExport = () => {
    try {
      exportToCSV(data.attendances, data.services, data.categories);
    } catch (e) {
      alert('Falha ao exportar. O navegador pode estar a bloquear o download.');
    }
  };

  const addCategory = () => {
    const name = prompt('Nome da Nova Categoria:');
    if (name) {
      const newCat: Category = { id: Date.now().toString(), name };
      onUpdateData({ ...data, categories: [...data.categories, newCat] });
    }
  };

  const removeCategory = (id: string) => {
    if (confirm('Tem a certeza? Isso não removerá os serviços associados mas dificultará a gestão.')) {
      onUpdateData({ ...data, categories: data.categories.filter(c => c.id !== id) });
    }
  };

  const addService = () => {
    const name = prompt('Nome do Serviço:');
    const price = prompt('Preço Padrão (Kz):');
    const catId = prompt('ID da Categoria (' + data.categories.map(c => `${c.id}:${c.name}`).join(', ') + '):');
    
    if (name && price && catId) {
      const newSrv: Service = { 
        id: Date.now().toString(), 
        name, 
        defaultPrice: Number(price), 
        categoryId: catId 
      };
      onUpdateData({ ...data, services: [...data.services, newSrv] });
    }
  };

  const removeService = (id: string) => {
    if (confirm('Remover este serviço?')) {
      onUpdateData({ ...data, services: data.services.filter(s => s.id !== id) });
    }
  };

  return (
    <div className="pb-20 space-y-8">
      <h2 className="text-xl font-bold flex items-center">
        <SettingsIcon className="mr-2" /> Definições e Gestão
      </h2>

      {/* Export Section */}
      <section className="bg-white p-6 rounded-3xl shadow-sm border border-orange-100">
        <h3 className="font-bold mb-4">Exportação de Dados</h3>
        <p className="text-sm text-gray-500 mb-6">Descarregue o relatório completo de atendimentos em formato compatível com Excel.</p>
        <button 
          onClick={handleExport}
          className="w-full flex items-center justify-center py-4 bg-green-600 text-white rounded-2xl font-bold space-x-2"
        >
          <Download size={20} />
          <span>Exportar para Excel (CSV)</span>
        </button>
      </section>

      {/* Categories Management */}
      <section className="bg-white p-6 rounded-3xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Categorias</h3>
          <button onClick={addCategory} className="text-orange-800"><PlusCircle size={24} /></button>
        </div>
        <div className="space-y-2">
          {data.categories.map(c => (
            <div key={c.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="font-medium">{c.name}</span>
              <button onClick={() => removeCategory(c.id)} className="text-red-400"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      </section>

      {/* Services Management */}
      <section className="bg-white p-6 rounded-3xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Serviços</h3>
          <button onClick={addService} className="text-orange-800"><PlusCircle size={24} /></button>
        </div>
        <div className="space-y-2">
          {data.services.map(s => (
            <div key={s.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium">{s.name}</p>
                <p className="text-xs text-gray-400">{s.defaultPrice.toLocaleString()} Kz</p>
              </div>
              <button onClick={() => removeService(s.id)} className="text-red-400"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      </section>

      <div className="p-4 bg-gray-100 rounded-2xl text-center text-xs text-gray-400">
        MM-Cabeleireiro v1.0.0 • Offline Ready
      </div>
    </div>
  );
};

export default Settings;
