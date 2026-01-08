
import { AppData, Category, Service, Attendance } from '../types';

const STORAGE_KEY = 'mm_cabeleireiro_data_v1';

const DEFAULT_DATA: AppData = {
  categories: [
    { id: '1', name: 'Tranças' },
    { id: '2', name: 'Cabelo Natural' },
    { id: '3', name: 'Unhas' },
    { id: '4', name: 'Tratamentos' }
  ],
  services: [
    { id: 's1', categoryId: '1', name: 'Tranças Box Braids', defaultPrice: 15000 },
    { id: 's2', categoryId: '2', name: 'Lavagem e Hidratação', defaultPrice: 5000 },
    { id: 's3', categoryId: '3', name: 'Manicure Simples', defaultPrice: 2500 }
  ],
  attendances: []
};

export const loadData = (): AppData => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Erro ao carregar dados:', e);
      return DEFAULT_DATA;
    }
  }
  return DEFAULT_DATA;
};

export const saveData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const exportToCSV = (attendances: Attendance[], services: Service[], categories: Category[]) => {
  const headers = ['Data', 'Hora', 'Categoria', 'Serviço', 'Preço (Kz)', 'Observação'];
  const rows = attendances.map(a => {
    const s = services.find(srv => srv.id === a.serviceId);
    const c = categories.find(cat => cat.id === a.categoryId);
    return [
      a.date,
      a.time,
      c?.name || '?',
      s?.name || '?',
      a.price.toString(),
      a.note || ''
    ];
  });

  const csvContent = [headers, ...rows].map(e => e.join(';')).join('\n');
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `relatorio_mm_cabeleireiro_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
