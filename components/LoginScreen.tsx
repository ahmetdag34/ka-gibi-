import React from 'react';
import { UserRole } from '../types';
import { UserIcon, BuildingStorefrontIcon } from './Icons';

interface LoginScreenProps {
  onSelectRole: (role: UserRole) => void;
}

const RoleButton: React.FC<{
  role: UserRole;
  label: string;
  icon: React.ElementType;
  onClick: (role: UserRole) => void;
}> = ({ role, label, icon: Icon, onClick }) => (
  <button
    onClick={() => onClick(role)}
    className="group flex flex-col items-center justify-center w-full md:w-64 h-48 md:h-64 p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out border-2 border-transparent hover:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-300"
  >
    <Icon className="h-16 w-16 text-slate-500 group-hover:text-indigo-600 transition-colors duration-300" />
    <span className="mt-4 text-xl font-semibold text-slate-700 group-hover:text-indigo-700 transition-colors duration-300">
      {label}
    </span>
  </button>
);

export default function LoginScreen({ onSelectRole }: LoginScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold text-slate-800 tracking-tight">
          Kaç <span className="text-indigo-600">Gibi?</span>
        </h1>
        <p className="mt-4 text-lg text-slate-500 max-w-md">
          Çevrenizdeki en iyi hizmetlere kolayca ulaşın ve randevunuzu anında alın.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <RoleButton
          role={UserRole.CUSTOMER}
          label="Müşteriyim"
          icon={UserIcon}
          onClick={onSelectRole}
        />
        <RoleButton
          role={UserRole.BUSINESS}
          label="İşletme Sahibiyim"
          icon={BuildingStorefrontIcon}
          onClick={onSelectRole}
        />
      </div>
    </div>
  );
}