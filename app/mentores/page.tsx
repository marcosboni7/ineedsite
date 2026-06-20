'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Link from 'next/link';
import UserDropdown from '@/components/UserDropdown';

type AnyObject = Record<string, any>;

interface MentorProfile {
  id: string;
  name?: string;
  email?: string;
  avatar?: string;
  image?: string;
  avatarUrl?: string;
  foto?: string;
  photo?: string;
  mentorProfile?: AnyObject | null;
  profileData?: AnyObject | string | null;
  [key: string]: any;
}

function safeParseJson(value: any): AnyObject {
  if (!value) return {};

  if (typeof value === 'object' && !Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch {
      return {};
    }
  }

  return {};
}

function cleanText(value: any): string {
  if (value === undefined || value === null) return '';

  const text = Array.isArray(value) ? value.join(', ') : String(value);

  return text
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&apos;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function toArray(value: any): string[] {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value.map(cleanText).filter(Boolean);
  }

  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.map(cleanText).filter(Boolean);
    } catch {}

    return value
      .split(',')
      .map(cleanText)
      .filter(Boolean);
  }

  return [];
}

function firstValue(...values: any[]) {
  return values.find(
    (value) => value !== undefined && value !== null && cleanText(value) !== ''
  );
}

function getProfile(mentor: MentorProfile): AnyObject {
  const profileData = safeParseJson(mentor.profileData);
  const mentorProfile = safeParseJson(mentor.mentorProfile);

  const merged = {
    ...mentor,
    ...mentorProfile,
    ...profileData,
  };

  return {
    ...merged,
    professionalName: firstValue(
      profileData.professionalName,
      mentorProfile.professionalName,
      mentor.professionalName,
      mentor.name
    ),
    currentRole: firstValue(
      profileData.currentRole,
      mentorProfile.currentRole,
      mentor.currentRole
    ),
    currentCompany: firstValue(
      profileData.currentCompany,
      mentorProfile.currentCompany,
      mentor.currentCompany
    ),
    city: firstValue(profileData.city, mentorProfile.city, mentor.city),
    country: firstValue(profileData.country, mentorProfile.country, mentor.country),
    bio: firstValue(profileData.bio, mentorProfile.bio, mentor.bio),
    mission: firstValue(profileData.mission, mentorProfile.mission, mentor.mission),
    linkedin: firstValue(profileData.linkedin, mentorProfile.linkedin, mentor.linkedin),
    instagram: firstValue(
      profileData.instagram,
      mentorProfile.instagram,
      mentor.instagram
    ),
    website: firstValue(profileData.website, mentorProfile.website, mentor.website),
    avatarUrl: firstValue(
      profileData.avatar,
      profileData.image,
      profileData.avatarUrl,
      profileData.foto,
      profileData.photo,
      mentorProfile.avatarUrl,
      mentor.avatar,
      mentor.image,
      mentor.avatarUrl,
      mentor.foto,
      mentor.photo
    ),
    languages: firstValue(
      profileData.languages,
      profileData.languagesMentoria,
      mentorProfile.languages,
      mentorProfile.languagesMentoria,
      mentor.languages
    ),
    specialties: toArray(
      firstValue(
        profileData.specialties,
        profileData.skills,
        profileData.areasMentoria,
        mentorProfile.specialties,
        mentorProfile.skills,
        mentorProfile.areasMentoria,
        mentor.specialties,
        mentor.skills,
        mentor.areasMentoria
      )
    ),
    businessStage: toArray(
      firstValue(
        profileData.businessStage,
        profileData.currentStage,
        profileData.stage,
        mentorProfile.businessStage,
        mentorProfile.currentStage,
        mentorProfile.stage,
        mentor.businessStage
      )
    ),
  };
}

function getMentorPhoto(mentor: MentorProfile) {
  return cleanText(getProfile(mentor).avatarUrl);
}

function safeUrl(url: any) {
  const value = cleanText(url);
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  return `https://${value}`;
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  const cleaned = cleanText(value);
  if (!cleaned) return null;

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#111] p-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <p className="mt-1 whitespace-pre-line text-sm text-white">{cleaned}</p>
    </div>
  );
}

function TextSection({
  title,
  value,
}: {
  title: string;
  value?: string | number | null;
}) {
  const cleaned = cleanText(value);
  if (!cleaned) return null;

  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <p className="whitespace-pre-line text-sm leading-7 text-zinc-300">
        {cleaned}
      </p>
    </section>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-yellow-400">
      {children}
    </h3>
  );
}

function TagsList({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400"
        >
          {cleanText(item)}
        </span>
      ))}
    </div>
  );
}

function Header({ onOpenModal }: { onOpenModal: () => void }) {
  const session = {
    user: {
      name: 'Marcos Boni',
      email: 'marcos@hubsite.com',
      avatarUrl: '',
      role: 'MENTOR',
    },
    status: 'authenticated',
  };

  const isMentorLogado =
    session.status === 'authenticated' && session.user.role === 'MENTOR';

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-zinc-800/80 bg-[#070707] px-6 md:px-12 lg:px-24">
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
        {isMentorLogado ? (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenModal}
              className="hidden h-9 items-center justify-center rounded-xl border border-zinc-800 bg-[#121212] px-4 text-xs font-bold text-white transition hover:border-yellow-500/40 hover:bg-yellow-500/[0.02] sm:flex"
            >
              ✨ Criar Produto
            </button>

            <UserDropdown user={session.user} />
          </div>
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

function ProductTypeModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  const productTypes = [
    {
      title: 'Mentoria',
      description:
        'Oferecer serviços de mentoria personalizados, capacitando mentores experientes para compartilhar insights e orientar indivíduos em seu desenvolvimento.',
      link: '/mentores/cursos/novo',
    },
    {
      title: 'Curso Online',
      description:
        'Crie cursos on-line envolventes e abrangentes, permitindo que seus alunos aprendam em seu próprio ritmo e melhorem suas habilidades.',
      link: '/mentores/cursos/novo',
    },
    {
      title: 'Evento',
      description:
        'Organize eventos presenciais ou virtuais com palestrantes, networking e experiências profissionais.',
      link: '/mentores/cursos/novo',
    },
    {
      title: 'Produto Físico',
      description:
        'Ofereça produtos físicos variados com uma solução prática para o seu público-alvo.',
      link: '/mentores/cursos/novo',
    },
    {
      title: 'Arquivo',
      description:
        'Crie produtos contendo arquivos e facilite o acesso por download após a compra.',
      link: '/mentores/cursos/novo',
    },
    {
      title: 'Outros',
      description:
        'Desenvolva outros tipos de produtos para atender às necessidades do seu público.',
      link: '/mentores/cursos/novo',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0d0d0d] p-6 shadow-2xl md:p-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 text-zinc-400 transition-colors hover:text-white"
        >
          ✕
        </button>

        <div className="mb-8">
          <h2 className="text-xl font-bold tracking-tight text-yellow-400 md:text-2xl">
            Selecione o tipo do produto
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productTypes.map((type) => (
            <Link
              key={type.title}
              href={type.link}
              onClick={onClose}
              className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#121212] p-6 transition-all duration-200 hover:border-yellow-500/30 hover:bg-yellow-500/[0.01]"
            >
              <div>
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-yellow-500/10 bg-yellow-500/5 text-yellow-400 transition-colors group-hover:bg-yellow-500/10">
                  ✦
                </div>

                <h3 className="mb-3 text-base font-bold text-white transition-colors group-hover:text-yellow-400">
                  {type.title}
                </h3>

                <p className="text-xs font-normal leading-relaxed text-zinc-400">
                  {type.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MentorDetailsModal({
  mentor,
  onClose,
}: {
  mentor: MentorProfile;
  onClose: () => void;
}) {
  const profile = getProfile(mentor);
  const photo = getMentorPhoto(mentor);
  const mentorName = cleanText(profile.professionalName || mentor.name || 'Mentor');

  const linkedin = safeUrl(profile.linkedin);
  const instagram = safeUrl(profile.instagram);
  const website = safeUrl(profile.website);
  const calendarLink = safeUrl(profile.calendarLink);
  const urgentMentorshipLink = safeUrl(profile.urgentMentorshipLink);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0c0c0e] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-zinc-400 hover:text-white"
        >
          ✕
        </button>

        <div className="space-y-8">
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
              {photo ? (
                <img
                  src={photo}
                  alt={mentorName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl font-bold uppercase text-yellow-400">
                  {mentorName.substring(0, 2) || 'ME'}
                </div>
              )}
            </div>

            <div className="pr-8">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                {mentorName}
              </h2>

              <p className="mt-1 text-sm font-semibold text-yellow-400">
                {cleanText(profile.currentRole) || 'Mentor de Negócios'}
              </p>

              {cleanText(profile.currentCompany) && (
                <p className="mt-1 text-sm text-zinc-400">
                  {cleanText(profile.currentCompany)}
                </p>
              )}

              {(cleanText(profile.city) || cleanText(profile.country)) && (
                <p className="mt-2 text-sm text-zinc-500">
                  {cleanText(profile.city)}
                  {cleanText(profile.city) && cleanText(profile.country) ? ', ' : ''}
                  {cleanText(profile.country)}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {cleanText(profile.mentorshipType || profile.format) && (
                  <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs font-bold text-yellow-400">
                    {cleanText(profile.mentorshipType || profile.format)}
                  </span>
                )}

                {cleanText(profile.experienceTime || profile.yearsExperience) && (
                  <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
                    {cleanText(profile.experienceTime || profile.yearsExperience)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <TextSection title="Sobre" value={profile.bio} />
          <TextSection title="Missão" value={profile.mission} />

          <section>
            <SectionTitle>Informações profissionais</SectionTitle>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoItem label="Nome" value={mentor.name} />
              <InfoItem label="E-mail" value={mentor.email} />
              <InfoItem label="Cargo atual" value={profile.currentRole} />
              <InfoItem label="Empresa atual" value={profile.currentCompany} />
              <InfoItem
                label="Experiência"
                value={profile.experienceTime || profile.yearsExperience}
              />
              <InfoItem
                label="Idiomas"
                value={profile.languages || profile.languagesMentoria}
              />
              <InfoItem label="Tipo de mentoria" value={profile.mentorshipType} />
              <InfoItem label="Formato" value={profile.format} />
              <InfoItem label="Preferência de trabalho" value={profile.workPreference} />
              <InfoItem label="Frequência ideal" value={profile.idealFrequency} />
              <InfoItem label="Receita ideal" value={profile.idealRevenue} />
              <InfoItem label="Cidade" value={profile.city} />
              <InfoItem label="País" value={profile.country} />
              <InfoItem label="Fuso horário" value={profile.timezone} />
              <InfoItem label="Valor por hora" value={profile.pricePerHour} />
              <InfoItem
                label="Duração da reunião"
                value={profile.meetingDuration}
              />
              <InfoItem
                label="Sessão gratuita?"
                value={profile.firstSessionFree}
              />
            </div>
          </section>

          <section>
            <SectionTitle>Experiência empreendedora</SectionTitle>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoItem
                label="Já fundou empresas?"
                value={profile.hasFoundedCompanies}
              />
              <InfoItem
                label="Empresas fundadas"
                value={profile.foundedCompaniesCount}
              />
              <InfoItem
                label="Já vendeu empresas?"
                value={profile.hasSoldCompanies}
              />
              <InfoItem
                label="Já captou investimento?"
                value={profile.hasRaisedInvestment}
              />
              <InfoItem label="Já liderou equipes?" value={profile.hasLedTeams} />
              <InfoItem
                label="Pessoas lideradas"
                value={profile.ledPeopleCount}
              />
              <InfoItem
                label="Anos mentorando"
                value={profile.mentorshipYears}
              />
              <InfoItem
                label="Pessoas mentoradas"
                value={profile.mentoredPeopleCount}
              />
              <InfoItem
                label="Empresas mentoradas"
                value={profile.mentoredCompaniesCount}
              />
              <InfoItem
                label="Histórico em incubadoras"
                value={profile.hasIncubatorHistory}
              />
              <InfoItem label="Incubadoras" value={profile.incubatorsList} />
            </div>
          </section>

          {profile.specialties && profile.specialties.length > 0 && (
            <section>
              <SectionTitle>Especialidades</SectionTitle>
              <TagsList items={profile.specialties} />
            </section>
          )}

          {profile.businessStage && profile.businessStage.length > 0 && (
            <section>
              <SectionTitle>Estágios que atende</SectionTitle>
              <TagsList items={profile.businessStage} />
            </section>
          )}

          <TextSection title="Principais resultados" value={profile.mainResults} />
          <TextSection title="Outras especialidades" value={profile.otherSpecialties} />
          <TextSection title="Certificações" value={profile.certifications} />
          <TextSection title="Palestras" value={profile.talks} />
          <TextSection
            title="Instituições de ensino"
            value={profile.teachingInstitutions}
          />
          <TextSection title="Aparições na mídia" value={profile.mediaAppearances} />
          <TextSection
            title="Valores inegociáveis"
            value={profile.nonNegotiableValues}
          />
          <TextSection title="Legado" value={profile.legacy} />
          <TextSection title="Vídeo" value={profile.videoUrl} />

          <div className="flex flex-wrap gap-3 border-t border-zinc-800 pt-6">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-white hover:border-yellow-500"
              >
                Linkedin
              </a>
            )}

            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-white hover:border-yellow-500"
              >
                Instagram
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-white hover:border-yellow-500"
              >
                Website
              </a>
            )}

            {calendarLink && (
              <a
                href={calendarLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-yellow-500 px-4 py-2 text-sm font-bold text-black hover:bg-yellow-400"
              >
                Agendar mentoria
              </a>
            )}

            {urgentMentorshipLink && (
              <a
                href={urgentMentorshipLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-black hover:bg-zinc-200"
              >
                Mentoria urgente
              </a>
            )}

            <Link
              href={`/mentores/${mentor.id}`}
              className="rounded-xl border border-yellow-500/30 px-4 py-2 text-sm font-bold text-yellow-400 hover:bg-yellow-500 hover:text-black"
            >
              Ver perfil e cursos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ListaMentoresPage() {
  const [mentors, setMentors] = useState<MentorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Todos');
  const [selectedStage, setSelectedStage] = useState('Todos');
  const [activeMentor, setActiveMentor] = useState<MentorProfile | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  const isCriador = true;

  const specialtiesOptions = [
    'Todos',
    'Estratégia',
    'Liderança',
    'Marketing',
    'Vendas',
    'Finanças',
    'Startups',
    'Tecnologia',
    'Inovação',
  ];

  const stagesOptions = ['Todos', 'Ideia', 'MVP', 'Validação', 'Tração', 'Escala'];

  useEffect(() => {
    async function loadMentors() {
      try {
        const response = await fetch('/api/mentores', { cache: 'no-store' });

        if (!response.ok) {
          throw new Error('Erro ao buscar mentores.');
        }

        const data = await response.json();

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.mentores)
            ? data.mentores
            : Array.isArray(data?.mentors)
              ? data.mentors
              : Array.isArray(data?.data)
                ? data.data
                : [];

        setMentors(list);
      } catch (err) {
        console.error('Erro ao buscar mentores:', err);
        setMentors([]);
      } finally {
        setLoading(false);
      }
    }

    loadMentors();
  }, []);

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      const profile = getProfile(mentor);
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !search ||
        cleanText(mentor.name).toLowerCase().includes(search) ||
        cleanText(mentor.email).toLowerCase().includes(search) ||
        cleanText(profile.professionalName).toLowerCase().includes(search) ||
        cleanText(profile.currentRole).toLowerCase().includes(search) ||
        cleanText(profile.currentCompany).toLowerCase().includes(search) ||
        cleanText(profile.bio).toLowerCase().includes(search);

      const matchesSpecialty =
        selectedSpecialty === 'Todos' ||
        profile.specialties?.some((item: string) => item === selectedSpecialty);

      const matchesStage =
        selectedStage === 'Todos' ||
        profile.businessStage?.some((item: string) => item === selectedStage);

      return matchesSearch && matchesSpecialty && matchesStage;
    });
  }, [mentors, searchTerm, selectedSpecialty, selectedStage]);

  return (
    <div className="min-h-screen bg-[#070707] text-white">
      <Header onOpenModal={() => setIsProductModalOpen(true)} />

      <main className="relative overflow-x-hidden px-6 py-12 sm:px-12 lg:px-24">
        <div className="pointer-events-none absolute left-1/4 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.04),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col gap-6 border-b border-zinc-800 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-yellow-400">
                Networking & Ecossistema
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Nossos Mentores
              </h1>
            </div>

            {isCriador && (
              <button
                type="button"
                onClick={() => setIsProductModalOpen(true)}
                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-yellow-500/20 bg-gradient-to-r from-yellow-500/5 to-yellow-500/10 px-5 text-sm font-bold text-yellow-400 transition hover:border-yellow-500/40 hover:from-yellow-500/10"
              >
                <span>Criar Novo Produto</span>

                <span className="rounded-lg bg-yellow-500 px-2.5 py-1 text-xs font-black text-black">
                  Criar Produto
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_240px_240px]">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>

              <input
                type="text"
                placeholder="Buscar por nome, cargo ou palavra-chave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10"
              />
            </div>

            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-white outline-none transition focus:border-yellow-500/70"
            >
              {specialtiesOptions.map((spec) => (
                <option key={spec} value={spec}>
                  {spec === 'Todos' ? 'Todas as Especialidades' : spec}
                </option>
              ))}
            </select>

            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-white outline-none transition focus:border-yellow-500/70"
            >
              {stagesOptions.map((stage) => (
                <option key={stage} value={stage}>
                  {stage === 'Todos' ? 'Todos os Estágios' : `Estágio: ${stage}`}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-yellow-500 border-t-transparent" />
            </div>
          ) : filteredMentors.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-800 bg-[#090909] p-12 text-center text-zinc-500">
              Nenhum mentor encontrado com os filtros selecionados.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredMentors.map((mentor) => {
                const profile = getProfile(mentor);
                const finalPhotoUrl = getMentorPhoto(mentor);
                const mentorName = cleanText(
                  profile.professionalName || mentor.name || 'Mentor'
                );

                return (
                  <div
                    key={mentor.id}
                    className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-zinc-900 bg-[#101010] transition-all duration-300 hover:border-yellow-500/40 hover:shadow-[0_0_25px_rgba(234,179,8,0.15)]"
                  >
                    {finalPhotoUrl ? (
                      <>
                        <img
                          src={finalPhotoUrl}
                          alt={mentorName}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';

                            const fallback =
                              e.currentTarget.parentElement?.querySelector(
                                '[data-fallback="true"]'
                              );

                            fallback?.classList.remove('hidden');
                          }}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        <div
                          data-fallback="true"
                          className="absolute inset-0 hidden h-full w-full items-center justify-center bg-gradient-to-b from-zinc-800 to-[#111113] text-3xl font-black uppercase tracking-widest text-zinc-600"
                        >
                          {mentorName.substring(0, 2) || 'ME'}
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 flex h-full w-full items-center justify-center bg-gradient-to-b from-zinc-800 to-[#111113] text-3xl font-black uppercase tracking-widest text-zinc-600">
                        {mentorName.substring(0, 2) || 'ME'}
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-transparent" />

                    <span className="absolute left-3 top-3 rounded border border-white/10 bg-black/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-400 backdrop-blur-sm">
                      {cleanText(profile.mentorshipType) || 'Mentoria de Negócios'}
                    </span>

                    <Link
                      href={`/mentores/${mentor.id}`}
                      className="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-lg border border-yellow-500/30 bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-400 opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-yellow-400 hover:bg-yellow-500 hover:text-black group-hover:opacity-100"
                    >
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                        />
                      </svg>

                      Ver Perfil e Cursos
                    </Link>

                    <div className="absolute bottom-0 left-0 z-10 flex w-full items-end justify-between gap-2 p-5">
                      <div>
                        <h3 className="text-base font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-yellow-400">
                          {mentorName}
                        </h3>

                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-yellow-500">
                          {cleanText(profile.currentRole) || 'Mentor de Negócios'}
                        </p>

                        {cleanText(profile.currentCompany) && (
                          <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-400">
                            {cleanText(profile.currentCompany)}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveMentor(mentor)}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur-sm transition hover:border-yellow-500 hover:bg-yellow-500 hover:text-black"
                      >
                        <span className="text-lg font-light leading-none">+</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {activeMentor && (
          <MentorDetailsModal
            mentor={activeMentor}
            onClose={() => setActiveMentor(null)}
          />
        )}

        <ProductTypeModal
          isOpen={isProductModalOpen}
          onClose={() => setIsProductModalOpen(false)}
        />
      </main>
    </div>
  );
}
