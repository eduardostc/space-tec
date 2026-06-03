import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Rocket, SignIn, SignOut, UserCircle } from '@phosphor-icons/react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { authenticated, login, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-space-900/80 backdrop-blur-xl border-b border-space-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-nebula-500 to-cosmic-500 rounded-lg flex items-center justify-center">
              <Rocket size={20} weight="fill" className="text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-nebula-400 to-cosmic-400 bg-clip-text text-transparent">
              Recife Space Tech
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            {authenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                >
                  <UserCircle size={20} />
                  <span className="hidden sm:inline">Painel</span>
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors"
                >
                  <SignOut size={20} />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </>
            ) : (
              <button
                onClick={login}
                className="btn-primary flex items-center gap-2"
              >
                <SignIn size={18} />
                Entrar / Cadastrar no Ecossistema
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
