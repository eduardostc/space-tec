import React from 'react';
import { Buildings, GraduationCap, Bank, Users, Atom, UserCircle, Funnel } from '@phosphor-icons/react';

const actorTypes = [
  { value: '', label: 'Todos', icon: Funnel },
  { value: 'Empresa/Indústria', label: 'Empresas', icon: Buildings },
  { value: 'Universidade/Academia', label: 'Universidades', icon: GraduationCap },
  { value: 'Governo/Setor Público', label: 'Governo', icon: Bank },
  { value: 'Representação/Associação', label: 'Associações', icon: Users },
  { value: 'Pesquisador', label: 'Pesquisadores', icon: Atom },
  { value: 'Cidadão', label: 'Cidadãos', icon: UserCircle },
];

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {actorTypes.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeFilter === value
              ? 'bg-nebula-500 text-white shadow-lg shadow-nebula-500/25'
              : 'bg-space-700 text-gray-400 hover:text-white hover:bg-space-600 border border-space-600'
          }`}
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </div>
  );
}
