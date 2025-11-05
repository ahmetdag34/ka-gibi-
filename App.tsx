
import React, { useState, useCallback, useEffect } from 'react';
import { UserRole, ServiceCategory, Business } from './types';
import { mockBusinesses, services } from './constants';
import LoginScreen from './components/LoginScreen';
import CustomerView from './components/CustomerView';
import BusinessView from './components/BusinessView';
import BookingModal from './components/BookingModal';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceCategory | null>(null);
  const [isBooking, setIsBooking] = useState<Business | null>(null);
  const [tokens, setTokens] = useState<number>(15);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    if (userRole === UserRole.CUSTOMER) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
          setLocationError(null);
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocationError("Konum bilgisi alınamadı. Lütfen tarayıcı ayarlarınızı kontrol edin.");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  }, [userRole]);


  const handleBookingComplete = useCallback(() => {
    setTokens(prev => prev + 10);
    setIsBooking(null);
    // In a real app, you'd send this to a backend.
  }, []);
  
  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    setSelectedService(null);
  };

  const handleLogout = () => {
    setUserRole(null);
    setSelectedService(null);
  };

  const renderContent = () => {
    if (!userRole) {
      return <LoginScreen onSelectRole={handleSelectRole} />;
    }

    if (userRole === UserRole.CUSTOMER) {
      return (
        <CustomerView
          services={services}
          selectedService={selectedService}
          onSelectService={setSelectedService}
          businesses={mockBusinesses}
          onBookNow={setIsBooking}
          tokens={tokens}
          onLogout={handleLogout}
          location={location}
          locationError={locationError}
        />
      );
    }

    if (userRole === UserRole.BUSINESS) {
      const businessOwnerData = mockBusinesses[0];
      return <BusinessView business={businessOwnerData} onLogout={handleLogout}/>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <main className="container mx-auto p-4 md:p-6">
        {renderContent()}
      </main>
      {isBooking && (
        <BookingModal
          business={isBooking}
          onClose={() => setIsBooking(null)}
          onBookingComplete={handleBookingComplete}
        />
      )}
    </div>
  );
}
