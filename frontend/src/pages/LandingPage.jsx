import React, { useState, useEffect } from 'react';
import { Rocket, Planet, Globe, Lightning } from '@phosphor-icons/react';
import ActivityCard from '../components/ActivityCard';
import FilterBar from '../components/FilterBar';
import api from '../services/api';

export default function LandingPage() {
  const [activities, setActivities] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeed();
  }, [filter]);

  async function loadFeed() {
    setLoading(true);
    try {
      const data = await api.getFeed({ actor_type: filter || undefined });
      setActivities(data);
    } catch (err) {
      console.error('Erro ao carregar feed:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-nebula-600/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-nebula-500/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-cosmic-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Planet size={24} className="text-nebula-400" />
              <span className="text-sm font-medium text-nebula-400 tracking-wide uppercase">
                Ecossistema 2026–2050
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transformando Recife em{' '}
              <span className="bg-gradient-to-r from-nebula-400 to-cosmic-400 bg-clip-text text-transparent">
                Hub de Inteligência Digital
              </span>{' '}
              do Espaço
            </h1>

            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Plataforma de orquestração de eventos e networking para conectar empresas,
              universidades, governo e pesquisadores no ecossistema de tecnologia espacial
              do Recife.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Globe size={18} className="text-cosmic-400" />
                <span>Dados Geoespaciais</span>
              </div>
              <div className="flex items-center gap-2">
                <Rocket size={18} className="text-nebula-400" />
                <span>NewSpace Economy</span>
              </div>
              <div className="flex items-center gap-2">
                <Lightning size={18} className="text-amber-400" />
                <span>Inovação Aberta</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feed Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Feed de Iniciativas</h2>
          <FilterBar activeFilter={filter} onFilterChange={setFilter} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-nebula-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : activities.length === 0 ? (
          <div className="text-center py-20">
            <Planet size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-500">Nenhuma iniciativa encontrada para este filtro.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
