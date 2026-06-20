'use client';

import Link from 'next/link';
import UserDropdown from './UserDropdown';

export default function Header() {
  // 1. Aqui você vai buscar a sessão real do seu app (ex: usando NextAuth `useSession()` ou seu contexto)
  // Por enquanto, vamos simular que o Marcos Boni está logado como MENTOR:
  const session = {
    user: {
      name: 'Marcos Boni',
      email: 'marcos@hubsite.com',
      avatarUrl: '', 
      role: 'MENTOR', // Define o tipo de usuário
    },
    status: 'authenticated' // 'authenticated' ou 'unauthenticated'
  };

  // Verifica se quem está navegando é de fato um mentor logado
  const isMentorLogado = session.status === 'authenticated' && session.user.role === 'MENTOR';

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-zinc-800 bg-[#070707] px-6 md:px-12">
      {/* Lado Esquerdo: Logo */}
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-500/25 bg-yellow-500/10">
          <span className="text-base font-black text-yellow-400">H</span>
        </div>
        <span className="text-sm font-semibold uppercase tracking-wider text-white">HubSite</span>
      </Link>

      {/* Centro: Links de Navegação */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
        <Link href="/mentores" className="text-white hover:text-white transition">
          Nossos Mentores
        </Link>
        <Link href="#" className="hover:text-white transition">
          Como Funciona
        </Link>
      </nav>

      {/* Lado Direito: Condicional do Dropdown */}
      <div className="flex items-center gap-4">
        {isMentorLogado ? (
          // SE FOR MENTOR: Mostra o menu dropdown para ele poder clicar e ir editar
          <UserDropdown user={session.user} />
        ) : (
          // SE NÃO FOR MENTOR (Visitante/Aluno): Mostra apenas os botões normais de login
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition">
              Entrar
            </Link>
            <Link href="/cadastro/mentor" className="rounded-xl bg-yellow-500 px-4 py-2.5 text-xs font-bold text-black transition hover:bg-yellow-400">
              Seja um Mentor
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}