import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UserCircle, PencilSimple, Trash, Plus, FloppyDisk,
  Article, Rocket, Warning
} from '@phosphor-icons/react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const actorTypes = [
  'Empresa/Indústria',
  'Universidade/Academia',
  'Governo/Setor Público',
  'Representação/Associação',
  'Pesquisador',
  'Cidadão',
];

const categories = ['Evento', 'Pesquisa', 'Projeto Produtivo', 'Educação'];

export default function Dashboard() {
  const { authenticated, login } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [activities, setActivities] = useState([]);
  const [profileForm, setProfileForm] = useState({});
  const [activityForm, setActivityForm] = useState({ title: '', description: '', category: 'Evento', external_link: '' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authenticated) {
      setLoading(false);
      return;
    }
    loadData();
  }, [authenticated]);

  async function loadData() {
    try {
      const [profileData, activitiesData] = await Promise.all([
        api.getMyProfile(),
        api.getMyActivities(),
      ]);
      setProfile(profileData);
      setProfileForm(profileData);
      setActivities(activitiesData);
    } catch (err) {
      setError('Erro ao carregar dados. Verifique sua autenticação.');
    } finally {
      setLoading(false);
    }
  }

  async function handleProfileSave(e) {
    e.preventDefault();
    try {
      const updated = await api.updateProfile({
        display_name: profileForm.display_name,
        actor_type: profileForm.actor_type,
        organization: profileForm.organization,
        bio: profileForm.bio,
        website: profileForm.website,
      });
      setProfile(updated);
      showMessage('Perfil atualizado com sucesso!');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleActivitySubmit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        await api.updateActivity(editingId, activityForm);
        showMessage('Atividade atualizada!');
      } else {
        await api.createActivity(activityForm);
        showMessage('Atividade publicada!');
      }
      setActivityForm({ title: '', description: '', category: 'Evento', external_link: '' });
      setEditingId(null);
      const data = await api.getMyActivities();
      setActivities(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Tem certeza que deseja excluir esta atividade?')) return;
    try {
      await api.deleteActivity(id);
      setActivities(activities.filter((a) => a.id !== id));
      showMessage('Atividade excluída.');
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(activity) {
    setEditingId(activity.id);
    setActivityForm({
      title: activity.title,
      description: activity.description,
      category: activity.category,
      external_link: activity.external_link || '',
    });
  }

  function showMessage(msg) {
    setMessage(msg);
    setError('');
    setTimeout(() => setMessage(''), 3000);
  }

  if (!authenticated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <Warning size={48} className="mx-auto text-amber-400 mb-4" />
        <h2 className="text-2xl font-bold mb-4">Acesso Restrito</h2>
        <p className="text-gray-400 mb-6">
          Você precisa estar autenticado para acessar o painel.
        </p>
        <button onClick={login} className="btn-primary">
          Entrar com Keycloak
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-nebula-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Messages */}
      {message && (
        <div className="mb-6 p-4 bg-cosmic-500/20 border border-cosmic-500/30 rounded-lg text-cosmic-400">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Profile + New Activity */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Section */}
          <section className="card">
            <div className="flex items-center gap-3 mb-6">
              <UserCircle size={28} className="text-nebula-400" />
              <h2 className="text-xl font-bold">Meu Perfil</h2>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nome de Exibição</label>
                <input
                  type="text"
                  className="input-field"
                  value={profileForm.display_name || ''}
                  onChange={(e) => setProfileForm({ ...profileForm, display_name: e.target.value })}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Tipo de Ator</label>
                  <select
                    className="input-field"
                    value={profileForm.actor_type || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, actor_type: e.target.value })}
                  >
                    <option value="">Selecione...</option>
                    {actorTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Organização Vinculada</label>
                  <input
                    type="text"
                    className="input-field"
                    value={profileForm.organization || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, organization: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Biografia</label>
                <textarea
                  className="input-field min-h-[80px]"
                  value={profileForm.bio || ''}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Website</label>
                <input
                  type="url"
                  className="input-field"
                  placeholder="https://"
                  value={profileForm.website || ''}
                  onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary flex items-center gap-2">
                <FloppyDisk size={18} />
                Salvar Perfil
              </button>
            </form>
          </section>

          {/* New Activity Form */}
          <section className="card">
            <div className="flex items-center gap-3 mb-6">
              <Rocket size={28} className="text-cosmic-400" />
              <h2 className="text-xl font-bold">
                {editingId ? 'Editar Atividade' : 'Nova Atividade'}
              </h2>
            </div>

            <form onSubmit={handleActivitySubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Título</label>
                <input
                  type="text"
                  className="input-field"
                  required
                  value={activityForm.title}
                  onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Descrição</label>
                <textarea
                  className="input-field min-h-[100px]"
                  required
                  value={activityForm.description}
                  onChange={(e) => setActivityForm({ ...activityForm, description: e.target.value })}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Categoria</label>
                  <select
                    className="input-field"
                    value={activityForm.category}
                    onChange={(e) => setActivityForm({ ...activityForm, category: e.target.value })}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Link Externo</label>
                  <input
                    type="url"
                    className="input-field"
                    placeholder="https://"
                    value={activityForm.external_link}
                    onChange={(e) => setActivityForm({ ...activityForm, external_link: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Plus size={18} />
                  {editingId ? 'Atualizar' : 'Publicar Atividade'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setEditingId(null);
                      setActivityForm({ title: '', description: '', category: 'Evento', external_link: '' });
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>

        {/* Right Column: My Activities */}
        <aside className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <Article size={24} className="text-gray-400" />
            <h3 className="text-lg font-bold">Minhas Publicações</h3>
          </div>

          {activities.length === 0 ? (
            <p className="text-gray-500 text-sm">Nenhuma atividade publicada ainda.</p>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className="card !p-4">
                  <h4 className="font-medium text-sm mb-1 line-clamp-1">{activity.title}</h4>
                  <p className="text-xs text-gray-500 mb-2">
                    {activity.category} • {new Date(activity.created_at).toLocaleDateString('pt-BR')}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(activity)}
                      className="flex items-center gap-1 text-xs text-nebula-400 hover:text-nebula-300 transition-colors"
                    >
                      <PencilSimple size={14} />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(activity.id)}
                      className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash size={14} />
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
