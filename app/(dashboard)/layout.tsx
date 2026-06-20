'use client';

import React from 'react';
import Link from 'next/link';
import UserDropdown from '@/components/UserDropdown';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Dados fictícios do mentor logado (em produção, pegue do seu Auth/Session)
  const sessionUser = {
    name: 'Marcos Boni',
    email: 'marcos@hubsite.com',
    avatarUrl: '', 
  };

  return (
    <div className="flex min-h-screen bg-[#070707] text-white">
      {/* Sidebar Lateral Fixa da Dashboard */}
      <aside className="w-64 border-r border-zinc-800/60 bg-[#090909] p-5 hidden md:flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 px-2 mb-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-500/25 bg-yellow-500/10">
              <span className="text-base font-black text-yellow-400">H</span>
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-white">HubSite</span>
          </div>

          <nav className="space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white transition">
              Início
            </Link>
            {/* O link para editar aponta para a rota da dashboard */}
            <Link href="/mentores/perfil" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white transition">
              Meu Perfil
            </Link>
          </nav>
        </div>
      </aside>

      {/* Painel do Conteúdo */}
      <div className="flex flex-1 flex-col">
        {/* BARRA SUPERIOR ONDE IMPORTAMOS O DROPDOWN */}
        <header className="flex h-16 w-full items-center justify-between border-b border-zinc-800/60 bg-[#090909] px-6">
          <div className="text-sm font-medium text-zinc-400">
            Painel do Mentor
          </div>

          {/* O menu dropdown fica isolado aqui, no canto direito superior */}
          <div className="flex items-center gap-4">
            <UserDropdown user={sessionUser} />
          </div>
        </header>

        {/* Conteúdo dinâmico da página que o usuário estiver acessando */}
        <main className="flex-1 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}