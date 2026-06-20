'use client';

import { useState } from 'react';
import Link from 'next/link';
import UserDropdown from '../../components/UserDropdown';

interface Mentorado {
  id: string;
  name: string;
  email: string;
  bio: string;
  imageUrl?: string;
  planType: 'GRATUITA' | 'PAGA' | 'PREMIUM';
  whatsapp?: string;
  linkedin?: string;
  instagram?: string;
  city?: string;
  country?: string;
  company: {
    name: string;
    foundationYear?: number | null;
    sector: string;
    businessModel: string[];
    stage: string;
    employeesCount?: string;
    annualRevenue?: string;
    operatingCountries?: string;
    companyWebsite?: string;
  };
  mainExperience?: string;
  experienceYears?: number;
  hasFailedCompany?: string;
  hasOtherBusinesses?: string;
  mainResult?: string;
  mainChallenge?: string;
  maturityDiagnostic?: {
    strategy: number;
    marketing: number;
    sales: number;
    leadership: number;
    finance: number;
    technology: number;
    peopleManagement: number;
    fundraising: number;
    processes: number;
    ai: number;
  };
  objectives: string[];
  whereIn12Months?: string;
  mentorshipThemes: string[];
  singleProblem90Days?: string;
  learningPreference?: string;
  mentorStylePreference?: string;
  desiredFrequency?: string;
}

interface CurrentUser {
  name?: string;
  email?: string;
  avatarUrl?: string;
  role?: string;
}

interface ListaMentoradosClientProps {
  mentoradosIniciais: Mentorado[];
  user?: CurrentUser;
}

function getInitials(name?: string) {
  return (
    name
      ?.trim()
      ?.split(' ')
      ?.slice(0, 2)
      ?.map((part) => part[0])
      ?.join('')
      ?.toUpperCase() || 'MT'
  );
}

function Header({ user }: { user?: CurrentUser }) {
  const safeUser = {
    name: user?.name || 'Usuário',
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || '',
    role: user?.role || '',
  };

  const isLogado = Boolean(safeUser.email || safeUser.name);

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-zinc-800 bg-[#070707] px-6 md:px-12">
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-500/25 bg-yellow-500/10">
          <span className="text-base font-black text-yellow-400">H</span>
        </div>

        <span className="text-sm font-semibold uppercase tracking-wider text-white">
          HubSite
        </span>
      </Link>

      <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-400 md:flex">
        <Link href="/mentores" className="text-white transition hover:text-white">
          Nossos Mentores
        </Link>

        <Link href="#" className="transition hover:text-white">
          Como Funciona
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        {isLogado ? (
          <UserDropdown user={safeUser} />
        ) : (
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              Entrar
            </Link>

            <Link
              href="/cadastro/mentor"
              className="rounded-xl bg-yellow-500 px-4 py-2.5 text-xs font-bold text-black transition hover:bg-yellow-400"
            >
              Seja um Mentor
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default function ListaMentoradosClient({
  mentoradosIniciais = [],
  user,
}: ListaMentoradosClientProps) {
  const safeUser = {
    name: user?.name || 'Usuário',
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || '',
    role: user?.role || '',
  };

  const [search, setSearch] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [activeMentorado, setActiveMentorado] = useState<Mentorado | null>(null);
  const [activeTab, setActiveTab] = useState<
    'perfil' | 'empresa' | 'diagnostico' | 'expectativas'
  >('perfil');

  const sectors = Array.from(
    new Set(
      mentoradosIniciais
        .map((m) => m.company?.sector)
        .filter(Boolean)
    )
  );

  const stages = Array.from(
    new Set(
      mentoradosIniciais
        .map((m) => m.company?.stage)
        .filter(Boolean)
    )
  );

  const filteredMentorados = mentoradosIniciais.filter((mentorado) => {
    const term = search.toLowerCase();

    const matchesSearch =
      mentorado.name?.toLowerCase().includes(term) ||
      mentorado.company?.name?.toLowerCase().includes(term) ||
      mentorado.bio?.toLowerCase().includes(term);

    const matchesSector =
      selectedSector === '' || mentorado.company?.sector === selectedSector;

    const matchesStage =
      selectedStage === '' || mentorado.company?.stage === selectedStage;

    return matchesSearch && matchesSector && matchesStage;
  });

  const labelStyle =
    'block text-[11px] text-zinc-500 font-medium uppercase tracking-wider mb-1';

  const valueStyle =
    'text-sm font-semibold text-white bg-[#101010] border border-zinc-800/60 rounded-xl px-4 py-3 min-h-[44px] flex items-center';

  return (
    <div className="min-h-screen bg-[#070707] text-white antialiased">
      <Header user={safeUser} />

      <main className="px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <header className="mb-10 border-b border-zinc-800/60 pb-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-500">
              Networking & Ecossistema
            </p>

            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Nossos Mentorados
            </h1>

            <p className="mt-3 text-sm text-zinc-500">
              {mentoradosIniciais.length} mentorado(s) cadastrado(s)
            </p>
          </header>

          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center text-zinc-500">
                🔎
              </span>

              <input
                type="text"
                placeholder="Buscar por nome, empresa ou palavra-chave..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/50"
              />
            </div>

            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="h-12 min-w-[200px] rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-zinc-300 outline-none transition focus:border-yellow-500/50"
            >
              <option value="">Todos os Setores</option>
              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>

            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="h-12 min-w-[200px] rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-zinc-300 outline-none transition focus:border-yellow-500/50"
            >
              <option value="">Todos os Estágios</option>
              {stages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>

          {filteredMentorados.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-800 py-16 text-center text-zinc-500">
              Nenhum mentorado encontrado.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredMentorados.map((mentorado) => (
                <div
                  key={mentorado.id}
                  className="group relative flex h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-[#141414] transition-all duration-300 hover:border-yellow-500/50 hover:shadow-[0_0_25px_rgba(234,179,8,0.12)]"
                >
                  {mentorado.imageUrl ? (
                    <>
                      <img
                        src={mentorado.imageUrl}
                        alt={mentorado.name}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#111111]">
                      <span className="select-none text-7xl font-black uppercase tracking-widest text-zinc-900">
                        {getInitials(mentorado.name)}
                      </span>

                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                    </div>
                  )}

                  <div className="relative z-10 flex items-center justify-between p-4">
                    <span className="rounded border border-zinc-800/60 bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      {mentorado.planType}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/mentorados/editar?id=${mentorado.id}`}
                        title="Editar Mentorado"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-black/60 text-zinc-400 transition hover:border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-400"
                      >
                        ✎
                      </Link>

                      <button
                        type="button"
                        title="Ver Detalhes"
                        onClick={() => {
                          setActiveMentorado(mentorado);
                          setActiveTab('perfil');
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-black/60 text-lg font-bold text-zinc-400 transition hover:border-yellow-500 hover:bg-yellow-500 hover:text-black"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="relative z-10 p-5 pt-20">
                    <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-yellow-400">
                      {mentorado.name}
                    </h3>

                    <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-yellow-500">
                      {mentorado.company?.name}
                    </p>

                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-400">
                      {mentorado.bio}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-3">
                      <span className="rounded-full border border-zinc-800 bg-zinc-900/90 px-2.5 py-0.5 text-[10px] font-medium text-zinc-400">
                        {mentorado.company?.sector}
                      </span>

                      <span className="rounded-full border border-zinc-800 bg-zinc-900/90 px-2.5 py-0.5 text-[10px] font-medium text-zinc-500">
                        {mentorado.company?.stage}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {activeMentorado && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-md">
            <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0c0c0c] p-6 text-white shadow-2xl sm:p-8">
              <button
                type="button"
                onClick={() => setActiveMentorado(null)}
                className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 text-sm text-zinc-400 transition hover:border-zinc-700 hover:text-white"
              >
                ✕
              </button>

              <div className="mb-6 flex items-start gap-4 pr-10">
                {activeMentorado.imageUrl ? (
                  <img
                    src={activeMentorado.imageUrl}
                    alt={activeMentorado.name}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-yellow-500/20 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-zinc-700/50 bg-gradient-to-br from-zinc-800 to-zinc-900 text-2xl font-black uppercase text-yellow-400">
                    {getInitials(activeMentorado.name)}
                  </div>
                )}

                <div>
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="rounded border border-yellow-500/20 bg-yellow-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-yellow-400">
                      {activeMentorado.planType}
                    </span>

                    <span className="text-xs text-zinc-500">
                      {activeMentorado.email}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight">
                    {activeMentorado.name}
                  </h2>

                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-yellow-500/90">
                    Founder @ {activeMentorado.company?.name}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto border-b border-zinc-800/80 pb-2">
                {[
                  { id: 'perfil', label: '👤 Perfil & Founder' },
                  { id: 'empresa', label: '🏢 A Empresa' },
                  { id: 'diagnostico', label: '📊 Diagnóstico' },
                  { id: 'expectativas', label: '🎯 Expectativas & Match' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`h-9 shrink-0 rounded-lg border px-4 text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400'
                        : 'border-transparent bg-transparent text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 max-h-[55vh] flex-1 space-y-6 overflow-y-auto pr-1">
                {activeTab === 'perfil' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-yellow-500">
                        Biografia Profissional
                      </h4>

                      <p className="whitespace-pre-line rounded-xl border border-zinc-900 bg-[#111] p-4 text-sm leading-7 text-zinc-300">
                        {activeMentorado.bio}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <span className={labelStyle}>WhatsApp</span>
                        <div className={valueStyle}>
                          {activeMentorado.whatsapp || 'Não informado'}
                        </div>
                      </div>

                      <div>
                        <span className={labelStyle}>LinkedIn</span>
                        <div className={valueStyle}>
                          {activeMentorado.linkedin ? (
                            <a
                              href={activeMentorado.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block w-full truncate text-yellow-500 hover:underline"
                            >
                              Ver Link
                            </a>
                          ) : (
                            'Não informado'
                          )}
                        </div>
                      </div>

                      <div>
                        <span className={labelStyle}>Instagram</span>
                        <div className={valueStyle}>
                          {activeMentorado.instagram ? (
                            <a
                              href={activeMentorado.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block w-full truncate text-yellow-500 hover:underline"
                            >
                              {activeMentorado.instagram}
                            </a>
                          ) : (
                            'Não informado'
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <span className={labelStyle}>Localização</span>
                        <div className={valueStyle}>
                          {[activeMentorado.city, activeMentorado.country]
                            .filter(Boolean)
                            .join(' / ') || 'Não informada'}
                        </div>
                      </div>

                      <div>
                        <span className={labelStyle}>Tempo de Experiência</span>
                        <div className={valueStyle}>
                          {activeMentorado.experienceYears ?? 0} Anos
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'empresa' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <span className={labelStyle}>Nome da Empresa</span>
                        <div className={valueStyle}>
                          {activeMentorado.company?.name || 'Não informado'}
                        </div>
                      </div>

                      <div>
                        <span className={labelStyle}>Ano de Fundação</span>
                        <div className={valueStyle}>
                          {activeMentorado.company?.foundationYear ||
                            'Não informado'}
                        </div>
                      </div>

                      <div>
                        <span className={labelStyle}>Setor de Atuação</span>
                        <div className={valueStyle}>
                          {activeMentorado.company?.sector || 'Não informado'}
                        </div>
                      </div>

                      <div>
                        <span className={labelStyle}>Estágio do Negócio</span>
                        <div className={valueStyle}>
                          {activeMentorado.company?.stage || 'Não informado'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'diagnostico' && (
                  <div className="space-y-4">
                    {[
                      ['🎯 Estratégia', activeMentorado.maturityDiagnostic?.strategy],
                      ['📣 Marketing', activeMentorado.maturityDiagnostic?.marketing],
                      ['💰 Vendas', activeMentorado.maturityDiagnostic?.sales],
                      ['👑 Liderança', activeMentorado.maturityDiagnostic?.leadership],
                      ['🏦 Finanças', activeMentorado.maturityDiagnostic?.finance],
                      ['💻 Tecnologia', activeMentorado.maturityDiagnostic?.technology],
                      [
                        '👥 Gestão de Pessoas',
                        activeMentorado.maturityDiagnostic?.peopleManagement,
                      ],
                      [
                        '🚀 Fundraising / Captação',
                        activeMentorado.maturityDiagnostic?.fundraising,
                      ],
                      ['⚙️ Processos', activeMentorado.maturityDiagnostic?.processes],
                      ['🤖 Inteligência Artificial', activeMentorado.maturityDiagnostic?.ai],
                    ].map(([label, value]) => (
                      <div
                        key={String(label)}
                        className="flex items-center justify-between rounded-xl border border-zinc-900 bg-[#111] p-3.5 px-4"
                      >
                        <span className="text-xs font-medium text-zinc-300">
                          {label}
                        </span>

                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className={`flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-bold ${
                                (Number(value) || 3) >= star
                                  ? 'bg-yellow-500 text-black'
                                  : 'bg-zinc-800 text-zinc-600'
                              }`}
                            >
                              {star}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'expectativas' && (
                  <div className="space-y-6">
                    <div>
                      <span className={labelStyle}>
                        Temas Solicitados para Mentoria
                      </span>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeMentorado.mentorshipThemes?.length > 0 ? (
                          activeMentorado.mentorshipThemes.map((theme) => (
                            <span
                              key={theme}
                              className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-300"
                            >
                              {theme}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-zinc-600">
                            Nenhum tema informado
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-yellow-500">
                        Desafio Prioritário em 90 dias
                      </h4>

                      <p className="rounded-xl border border-red-500/10 bg-red-500/[0.03] p-4 text-sm leading-6 text-zinc-300">
                        {activeMentorado.singleProblem90Days ||
                          activeMentorado.mainChallenge ||
                          'Não informado'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-zinc-900 pt-4">
                <Link
                  href={`/mentorados/editar?id=${activeMentorado.id}`}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-yellow-500 px-6 text-sm font-bold text-black transition hover:bg-yellow-400"
                >
                  Editar Perfil
                </Link>

                <button
                  type="button"
                  onClick={() => setActiveMentorado(null)}
                  className="h-11 rounded-xl border border-zinc-800 bg-zinc-900 px-6 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                >
                  Fechar Painel
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}