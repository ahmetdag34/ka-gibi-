
import React from 'react';
import { Business } from '../types';
import { StarIcon, MapPinIcon, PhoneIcon } from './Icons';

interface BusinessCardProps {
    business: Business;
    onBookNow: (business: Business) => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({ business, onBookNow }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row transition-shadow duration-300 hover:shadow-xl">
            <img src={business.image} alt={business.name} className="w-full md:w-1/3 h-48 md:h-auto object-cover" />
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                    <h3 className="text-xl font-bold text-slate-800">{business.name}</h3>
                    <div className="flex items-center gap-2 text-sm my-2">
                        <StarIcon className="h-5 w-5 text-amber-400" />
                        <span className="font-bold">{business.rating}</span>
                        <span className="text-slate-500">({business.reviewCount} yorum)</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-slate-600 mt-2">
                        <MapPinIcon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <span>{business.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                        <PhoneIcon className="h-5 w-5" />
                        <span>{business.phone}</span>
                    </div>
                </div>
                <div className="mt-6 text-right">
                    <button
                        onClick={() => onBookNow(business)}
                        className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-4 focus:ring-indigo-300"
                    >
                        Randevu Al
                    </button>
                </div>
            </div>
        </div>
    );
};
