
import React, { useState } from 'react';
import { Business } from '../types';
import { XMarkIcon, CheckCircleIcon } from './Icons';

interface BookingModalProps {
  business: Business;
  onClose: () => void;
  onBookingComplete: () => void;
}

export default function BookingModal({ business, onClose, onBookingComplete }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(business.availableSlots[0]?.date || null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleBookClick = () => {
    if (selectedDate && selectedTime) {
      // In a real app, this would be an API call.
      // Simulating success here.
      setIsConfirmed(true);
      setTimeout(() => {
        onBookingComplete();
      }, 2000); // Close modal after 2 seconds
    }
  };

  const availableTimes = business.availableSlots.find(slot => slot.date === selectedDate)?.times || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md relative animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <XMarkIcon className="h-6 w-6" />
        </button>

        {isConfirmed ? (
          <div className="p-8 text-center">
            <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Randevunuz Onaylandı!</h2>
            <p className="text-slate-600">
              {selectedDate}, saat {selectedTime} için {business.name} adlı işletmeden randevunuz başarıyla oluşturuldu.
            </p>
             <p className="mt-4 font-semibold text-amber-700">+10 Token kazandınız!</p>
          </div>
        ) : (
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-2">{business.name}</h2>
            <p className="text-slate-500 mb-6">Lütfen uygun bir tarih ve saat seçin.</p>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Tarih Seçin</h3>
              <div className="flex gap-2">
                {business.availableSlots.map(slot => (
                  <button
                    key={slot.date}
                    onClick={() => {
                        setSelectedDate(slot.date)
                        setSelectedTime(null)
                    }}
                    className={`px-4 py-2 rounded-lg border-2 font-semibold transition-colors ${
                      selectedDate === slot.date
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-indigo-500'
                    }`}
                  >
                    {slot.date}
                  </button>
                ))}
              </div>
            </div>

            {selectedDate && (
              <div className="mb-8">
                <h3 className="font-semibold mb-3">Saat Seçin</h3>
                {availableTimes.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {availableTimes.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-2 rounded-lg border-2 font-mono text-sm transition-colors ${
                          selectedTime === time
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-indigo-500'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                    <p className="text-slate-500 text-sm">Bu tarih için uygun saat bulunmamaktadır.</p>
                )}
              </div>
            )}
            
            <button
              onClick={handleBookClick}
              disabled={!selectedTime || !selectedDate}
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-indigo-300"
            >
              Randevuyu Onayla
            </button>
          </div>
        )}
      </div>
       <style>{`
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
          }
      `}</style>
    </div>
  );
}
