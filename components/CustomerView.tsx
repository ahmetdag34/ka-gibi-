import React from 'react';
import { Service, ServiceCategory, Business } from '../types';
import { BusinessCard } from './BusinessCard';
import { StarIcon, ArrowLeftIcon, LogoutIcon } from './Icons';

interface CustomerViewProps {
  services: Service[];
  selectedService: ServiceCategory | null;
  onSelectService: (service: ServiceCategory | null) => void;
  businesses: Business[];
  onBookNow: (business: Business) => void;
  tokens: number;
  onLogout: () => void;
  location: { lat: number; lon: number } | null;
  locationError: string | null;
}

const ServiceSelector: React.FC<{ services: Service[], onSelectService: (service: ServiceCategory) => void }> = ({ services, onSelectService }) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
        {services.map(({ category, icon: Icon }) => (
            <button
                key={category}
                onClick={() => onSelectService(category)}
                className="group flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-2 border-transparent hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
                <Icon className="h-12 w-12 text-slate-500 group-hover:text-indigo-600 transition-colors" />
                <span className="mt-3 text-center font-semibold text-slate-700 text-sm md:text-base">{category}</span>
            </button>
        ))}
    </div>
);

const BusinessList: React.FC<{ businesses: Business[], category: ServiceCategory, onBookNow: (business: Business) => void }> = ({ businesses, category, onBookNow }) => {
    const filteredBusinesses = businesses.filter(b => b.category === category);

    return (
        <div className="space-y-6">
            {filteredBusinesses.length > 0 ? (
                filteredBusinesses.map(business => (
                    <BusinessCard key={business.id} business={business} onBookNow={onBookNow} />
                ))
            ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <p className="text-slate-500">Bu kategoride henüz bir işletme bulunmuyor.</p>
                </div>
            )}
        </div>
    );
};

export default function CustomerView({ services, selectedService, onSelectService, businesses, onBookNow, tokens, onLogout, location, locationError }: CustomerViewProps) {
    return (
        <div className="max-w-4xl mx-auto">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-indigo-600">Kaç Gibi?</h1>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-amber-100 text-amber-800 font-bold py-2 px-4 rounded-full">
                        <StarIcon className="h-5 w-5 text-amber-500" />
                        <span>{tokens} Token</span>
                    </div>
                    <button onClick={onLogout} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                        <LogoutIcon className="h-6 w-6 text-slate-600"/>
                    </button>
                </div>
            </header>

            {selectedService ? (
                <div>
                    <button onClick={() => onSelectService(null)} className="flex items-center gap-2 mb-6 text-slate-600 font-semibold hover:text-indigo-600 transition-colors">
                        <ArrowLeftIcon className="h-5 w-5" />
                        <span>Geri Dön</span>
                    </button>
                    <h2 className="text-2xl font-bold mb-6">{selectedService}</h2>
                    <BusinessList businesses={businesses} category={selectedService} onBookNow={onBookNow} />
                </div>
            ) : (
                <div>
                    <h2 className="text-2xl font-bold mb-2">Hangi hizmeti arıyorsunuz?</h2>
                    <p className="text-slate-500 mb-6">Yakınınızdaki işletmeleri bulmak için bir kategori seçin.</p>
                     {locationError && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-4" role="alert">{locationError}</div>}
                    {!location && !locationError && <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-md mb-4" role="alert">Konum bilgisi alınıyor...</div>}
                    <ServiceSelector services={services} onSelectService={onSelectService} />
                </div>
            )}
        </div>
    );
}