'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserDropdownProps {
  user?: {
    name?: string;
    email?: string;
    avatarUrl?: string;
    role?: 'MENTOR' | 'MENTORADO' | string;
  };
}

export default function UserDropdown({ user }: UserDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const safeUser = {
    name: user?.name || 'Usuário',
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || '',
    role: user?.role || '',
  };

  const isMentorado = safeUser.role === 'MENTORADO';

  const perfilHref = isMentorado
    ? '/mentorados/editar'
    : '/cadastro/mentor/perfil';

  const perfilLabel = isMentorado
    ? 'Meu Perfil de Mentorado'
    : 'Meu Perfil de Mentor';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  async function handleLogout() {
    router.push('/login');
  }

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 rounded-xl border border-zinc-800/60 bg-[#101010] p-2 pr-4 transition hover:border-zinc-700 focus:outline-none"
      >
        <div className="relative h-9 w-9 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900">
          {safeUser.avatarUrl ? (
            <img
              src={safeUser.avatarUrl}
              alt={safeUser.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-yellow-500/10 text-sm font-bold text-yellow-400">
              {safeUser.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="hidden flex-col text-left sm:flex">
          <span className="max-w-[120px] truncate text-xs font-semibold text-white">
            {safeUser.name}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
            Painel
          </span>
        </div>

        <svg
          className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-zinc-800 bg-[#090909] p-1.5 shadow-2xl">
          <div className="px-3 py-2.5">
            <p className="text-xs font-medium text-zinc-500">Conectado como</p>
            <p className="mt-0.5 truncate text-sm font-bold text-white">
              {safeUser.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-zinc-400">
              {safeUser.email}
            </p>
          </div>

          <div className="my-1 border-t border-zinc-800/60" />

          <div className="space-y-0.5">
            <Link
              href={perfilHref}
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-yellow-500 hover:text-black"
            >
              <span>👤</span>
              <span>{perfilLabel}</span>
            </Link>

            {safeUser.role === 'MENTOR' && (
              <Link
                href="/mentorados"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-yellow-500 hover:text-black"
              >
                <span>📚</span>
                <span>Ver Meus Mentorados</span>
              </Link>
            )}
          </div>

          <div className="my-1 border-t border-zinc-800/60" />

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <span>🚪</span>
            <span>Sair da Conta</span>
          </button>
        </div>
      )}
    </div>
  );
}