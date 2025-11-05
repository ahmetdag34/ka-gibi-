
import React from 'react';
import { Business } from '../types';
import { StarIcon, CalendarIcon, UsersIcon, LogoutIcon } from './Icons';

interface BusinessViewProps {
  business: Business;
  onLogout: () => void;
}

const StatCard: React.FC<{ icon: React.ElementType; title: string; value: string | number; color: string }> = ({ icon: Icon, title, value, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className={`p-3 rounded-full mr-4 ${color}`}>
            <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
    </div>
);

export default function BusinessView({ business, onLogout }: BusinessViewProps) {
  const upcomingAppointments = [
      { time: '14:00', customer: 'Ayşe Yılmaz' },
      { time: '15:30', customer: 'Mehmet Öztürk' },
      { time: '17:00', customer: 'Fatma Kaya' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800">İşletme Paneli</h1>
            <button onClick={onLogout} className="flex items-center gap-2 py-2 px-4 rounded-md text-slate-600 hover:bg-slate-200 transition-colors">
                <LogoutIcon className="h-5 w-5"/>
                <span>Çıkış Yap</span>
            </button>
        </header>

        <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
                <img src={business.image} alt={business.name} className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500" />
                <div>
                    <h2 className="text-3xl font-bold">{business.name}</h2>
                    <p className="text-slate-500">{business.address}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <StarIcon className="h-5 w-5 text-amber-400" />
                        <span className="font-bold">{business.rating}</span>
                        <span className="text-slate-500">({business.reviewCount} yorum)</span>
                    </div>
                </div>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
            <StatCard icon={CalendarIcon} title="Bugünkü Randevular" value="8" color="bg-blue-500" />
            <StatCard icon={UsersIcon} title="Müdavim Müşteriler" value="42" color="bg-green-500" />
            <StatCard icon={StarIcon} title="Kazanılan Tokenlar" value="1250" color="bg-amber-500" />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">Yaklaşan Randevular (Bugün)</h3>
            <ul className="space-y-3">
                {upcomingAppointments.map((appt, index) => (
                    <li key={index} className="flex justify-between items-center p-3 bg-slate-50 rounded-md">
                        <span className="font-semibold text-slate-700">{appt.customer}</span>
                        <span className="font-mono text-indigo-600 bg-indigo-100 py-1 px-3 rounded-full">{appt.time}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  );
}
