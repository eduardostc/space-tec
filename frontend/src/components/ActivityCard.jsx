import React from 'react';
import { CalendarBlank, Tag, Buildings, ArrowSquareOut } from '@phosphor-icons/react';

const categoryColors = {
  'Evento': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Pesquisa': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Projeto Produtivo': 'bg-cosmic-500/20 text-cosmic-400 border-cosmic-500/30',
  'Educação': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
};

export default function ActivityCard({ activity }) {
  const colorClass = categoryColors[activity.category] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';

  return (
    <article className="card group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${colorClass}`}>
              <Tag size={12} />
              {activity.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <CalendarBlank size={12} />
              {new Date(activity.created_at).toLocaleDateString('pt-BR')}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-nebula-400 transition-colors">
            {activity.title}
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
            {activity.description}
          </p>

          {activity.author && (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-nebula-500 to-cosmic-500 flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">
                  {activity.author.display_name?.charAt(0) || '?'}
                </span>
              </div>
              <span className="text-gray-300 font-medium">{activity.author.display_name}</span>
              {activity.author.actor_type && (
                <span className="flex items-center gap-1 text-gray-500 text-xs">
                  <Buildings size={11} />
                  {activity.author.actor_type}
                </span>
              )}
            </div>
          )}
        </div>

        {activity.external_link && (
          <a
            href={activity.external_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 p-2 text-gray-500 hover:text-nebula-400 transition-colors"
            title="Link externo"
          >
            <ArrowSquareOut size={20} />
          </a>
        )}
      </div>
    </article>
  );
}
