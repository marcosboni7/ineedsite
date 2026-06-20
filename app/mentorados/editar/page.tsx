import Header from '@/components/Header';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface PageProps {
  searchParams?: Promise<{ id?: string }>;
}

function safeJson(value: any, fallback: any = {}) {
  try {
    if (!value) return fallback;
    if (typeof value === 'string') return JSON.parse(value);
    return value;
  } catch {
    return fallback;
  }
}

function safeArray(value: any): string[] {
  try {
    if (!value) return [];
    if (Array.isArray(value)) return value;

    if (typeof value === 'string') {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    }

    return [];
  } catch {
    return [];
  }
}

export default async function EditarMentoradoPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const loggedUserId = cookieStore.get('userId')?.value;

  const params = searchParams ? await searchParams : {};
  const id = params?.id || loggedUserId;

  if (!id) return notFound();

  const usuario = await prisma.user.findUnique({
    where: { id },
    include: {
      mentoradoProfile: true,
      mentorProfile: true,
    },
  });

  if (!usuario) return notFound();

  const perfil = (usuario.mentoradoProfile as any) || {};
  const userProfileData = safeJson((usuario as any).profileData, {});
  const perfilProfileData = safeJson(perfil.profileData, {});
  const extraAnswers = safeJson(perfil.extraAnswers, {});

  const data = {
    ...userProfileData,
    ...perfilProfileData,
    ...extraAnswers,
    ...perfil,
  };

  const getField = (keys: string | string[], fallback: any = '') => {
    const keyList = Array.isArray(keys) ? keys : [keys];

    for (const key of keyList) {
      if (data[key] !== undefined && data[key] !== null && data[key] !== '') {
        return data[key];
      }
    }

    return fallback;
  };

  const maturityDiagnostic =
    getField('maturityDiagnostic') || {
      strategy: getField('maturityStrategy', 3),
      marketing: getField('maturityMarketing', 3),
      sales: getField('maturitySales', 3),
      leadership: getField('maturityLeadership', 3),
      finance: getField('maturityFinance', 3),
      technology: getField('maturityTechnology', 3),
      peopleManagement: getField('maturityPeopleManagement', 3),
      fundraising: getField('maturityFundraising', 3),
      processes: getField('maturityProcesses', 3),
      ai: getField('maturityAI', 3),
    };

  const dados = {
    id: usuario.id,
    name: usuario.name || getField('name'),
    email: usuario.email || getField('email'),
    whatsapp: getField('whatsapp'),
    linkedin: getField('linkedin'),
    instagram: getField('instagram'),
    city: getField('city'),
    country: getField('country'),
    bio: getField('bio'),
    imageUrl: getField([
      'avatarUrl',
      'avatar',
      'image',
      'imageUrl',
      'foto',
      'photo',
    ]),

    companyName: getField(['companyName', 'company']),
    foundationYear: getField(['foundingYear', 'foundationYear']),
    sector: getField(['industry', 'businessSector', 'sector']),
    stage: getField(['currentStage', 'stage']),
    businessModel: safeArray(getField('businessModel')),
    employeesCount: getField(['employeeCount', 'employeesCount', 'teamSize']),
    annualRevenue: getField(['annualRevenue', 'revenue']),
    operatingCountries: getField(['operatingCountries', 'market']),
    companyWebsite: getField(['companyWebsite', 'website']),

    mainExperience: getField(['mainExperience', 'background']),
    experienceYears: getField(['experienceYears', 'yearsOfExperience']),
    hasFailedCompany: getField(['hasFailedCompany', 'failedCompany']),
    hasOtherBusinesses: getField(['hasOtherBusinesses', 'otherBusinesses']),
    mainResult: getField(['biggestResult', 'mainResult', 'achievement']),
    mainChallenge: getField(['biggestDesafio', 'mainChallenge', 'challenge']),

    objectives: safeArray(getField('objectives')),
    whereIn12Months: getField([
      'objective',
      'whereIn12Months',
      'vision12Months',
    ]),
    mentorshipThemes: safeArray(
      getField(['wantedMentorshipAreas', 'mentorshipThemes', 'themes'])
    ),
    singleProblem90Days: getField([
      'singleProblem90Days',
      'mainProblem90Days',
      'biggestDesafio',
    ]),

    learningPreference: getField(['learningPreference', 'learningStyle']),
    mentorStylePreference: getField(['mentorStylePreference', 'mentorStyle']),
    desiredFrequency: getField(['desiredFrequency', 'frequency']),
  };

  const inputClass =
    'h-12 w-full rounded-xl border border-zinc-800 bg-[#0b0b0b] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const textareaClass =
    'w-full resize-none rounded-xl border border-zinc-800 bg-[#0b0b0b] px-4 py-3 text-sm leading-7 text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const labelClass =
    'mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500';

  const cardClass =
    'rounded-2xl border border-zinc-800 bg-[#101010] p-6 shadow-[0_0_40px_rgba(0,0,0,0.25)]';

  return (
    <div className="min-h-screen bg-[#070707] text-white">
      <Header />

      <div className="border-b border-zinc-900 bg-[#090909] px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.32em] text-yellow-500">
              Área do Empreendedor
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
              Editar Perfil do Mentorado
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Atualize todos os dados do cadastro, empresa, diagnóstico e
              preferências.
            </p>
          </div>
        </div>
      </div>

      <main className="px-6 py-8 md:px-12">
        <form className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
          <aside className="hidden xl:block">
            <div className="sticky top-6 rounded-2xl border border-zinc-800 bg-[#101010] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Progresso do perfil
              </p>

              <div className="mt-5 space-y-3 text-sm">
                {[
                  'Dados Pessoais',
                  'Sobre a Empresa',
                  'Sobre o Founder',
                  'Diagnóstico',
                  'Objetivos',
                  'Match com Mentores',
                  'Preferências',
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0b0b0b] px-3 py-3 text-zinc-300"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-yellow-500 text-xs font-black text-black">
                      {index + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                  Registro
                </p>
                <p className="mt-2 break-all text-xs text-zinc-400">
                  {dados.id}
                </p>
              </div>
            </div>
          </aside>

          <section className="space-y-8">
            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                1. Dados Pessoais
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className={labelClass}>Foto de perfil</label>

                  <div className="flex flex-col gap-6 rounded-2xl border border-zinc-800 bg-[#0b0b0b] p-5 sm:flex-row sm:items-center">
                    <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-zinc-800 bg-[#101010]">
                      {dados.imageUrl ? (
                        <img
                          src={dados.imageUrl}
                          alt={dados.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-3xl font-black text-yellow-500">
                          {(dados.name || 'U').charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                        Foto de Perfil
                      </p>

                      <p className="mt-2 text-sm text-zinc-500">
                        Use uma imagem nítida e profissional. Tamanho máximo:
                        5MB.
                      </p>

                      <label className="mt-4 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-yellow-500 px-5 text-sm font-black text-black transition hover:bg-yellow-400">
                        Substituir foto
                        <input type="file" accept="image/*" className="hidden" />
                      </label>

                      <input
                        name="imageUrl"
                        defaultValue={dados.imageUrl}
                        type="hidden"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Nome completo</label>
                  <input
                    name="name"
                    defaultValue={dados.name}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>E-mail</label>
                  <input
                    name="email"
                    defaultValue={dados.email}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>WhatsApp</label>
                  <input
                    name="whatsapp"
                    defaultValue={dados.whatsapp}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>LinkedIn</label>
                  <input
                    name="linkedin"
                    defaultValue={dados.linkedin}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Instagram</label>
                  <input
                    name="instagram"
                    defaultValue={dados.instagram}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Cidade</label>
                  <input
                    name="city"
                    defaultValue={dados.city}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>País</label>
                  <input
                    name="country"
                    defaultValue={dados.country}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className={labelClass}>Breve Bio</label>
                <textarea
                  name="bio"
                  rows={7}
                  defaultValue={dados.bio}
                  className={textareaClass}
                />
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                2. Sobre a Empresa
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Nome da empresa</label>
                  <input
                    name="companyName"
                    defaultValue={dados.companyName}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Ano de fundação</label>
                  <input
                    name="foundationYear"
                    defaultValue={dados.foundationYear}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Setor de atuação</label>
                  <input
                    name="sector"
                    defaultValue={dados.sector}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Estágio atual</label>
                  <input
                    name="stage"
                    defaultValue={dados.stage}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Número de colaboradores</label>
                  <input
                    name="employeesCount"
                    defaultValue={dados.employeesCount}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Faturamento anual</label>
                  <input
                    name="annualRevenue"
                    defaultValue={dados.annualRevenue}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Países onde atua</label>
                  <input
                    name="operatingCountries"
                    defaultValue={dados.operatingCountries}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Site da empresa</label>
                  <input
                    name="companyWebsite"
                    defaultValue={dados.companyWebsite}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className={labelClass}>Modelo de negócio</label>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {['Negócio físico', 'Negócio digital', 'Negócio híbrido'].map(
                    (item) => (
                      <label
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4 text-sm text-zinc-300"
                      >
                        <input
                          type="checkbox"
                          name="businessModel"
                          value={item}
                          defaultChecked={dados.businessModel.includes(item)}
                          className="accent-yellow-500"
                        />
                        {item}
                      </label>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                3. Sobre o Founder
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Principal experiência profissional
                  </label>
                  <input
                    name="mainExperience"
                    defaultValue={dados.mainExperience}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Anos de experiência</label>
                  <input
                    name="experienceYears"
                    defaultValue={dados.experienceYears}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Você já faliu alguma empresa?
                  </label>
                  <input
                    name="hasFailedCompany"
                    defaultValue={dados.hasFailedCompany}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Já fundou outros negócios?
                  </label>
                  <input
                    name="hasOtherBusinesses"
                    defaultValue={dados.hasOtherBusinesses}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className={labelClass}>
                  Maior resultado profissional
                </label>
                <textarea
                  name="mainResult"
                  rows={4}
                  defaultValue={dados.mainResult}
                  className={textareaClass}
                />
              </div>

              <div className="mt-5">
                <label className={labelClass}>Maior desafio hoje</label>
                <textarea
                  name="mainChallenge"
                  rows={4}
                  defaultValue={dados.mainChallenge}
                  className={textareaClass}
                />
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                4. Diagnóstico de Maturidade
              </h2>

              <div className="mt-6 space-y-3">
                {[
                  ['Estratégia', 'strategy'],
                  ['Marketing', 'marketing'],
                  ['Vendas', 'sales'],
                  ['Liderança', 'leadership'],
                  ['Finanças', 'finance'],
                  ['Tecnologia', 'technology'],
                  ['Gestão de Pessoas', 'peopleManagement'],
                  ['Captação de Investimentos', 'fundraising'],
                  ['Processos', 'processes'],
                  ['Inteligência Artificial', 'ai'],
                ].map(([label, key]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4"
                  >
                    <span className="text-sm font-semibold text-zinc-300">
                      {label}
                    </span>

                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <label
                          key={num}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-xs font-black text-zinc-400"
                        >
                          <input
                            type="radio"
                            name={`maturity_${key}`}
                            value={num}
                            defaultChecked={
                              Number((maturityDiagnostic as any)?.[key]) === num
                            }
                            className="hidden"
                          />
                          {num}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                5. Objetivos para os Próximos 12 Meses
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-4">
                {[
                  'Aumentar faturamento',
                  'Conseguir investimento',
                  'Validar produto',
                  'Expandir equipe',
                  'Internacionalizar',
                  'Estruturar processos',
                  'Criar conselho consultivo',
                  'Desenvolver liderança',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4 text-sm text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      name="objectives"
                      value={item}
                      defaultChecked={dados.objectives.includes(item)}
                      className="accent-yellow-500"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <div className="mt-5">
                <label className={labelClass}>
                  Onde deseja estar nos próximos 12 meses?
                </label>
                <textarea
                  name="whereIn12Months"
                  rows={4}
                  defaultValue={dados.whereIn12Months}
                  className={textareaClass}
                />
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                6. Match com Mentores
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-4">
                {[
                  'Marketing',
                  'Branding',
                  'Vendas',
                  'Liderança',
                  'Finanças',
                  'Tecnologia',
                  'IA',
                  'Gestão de Pessoas',
                  'Jurídico',
                  'Internacionalização',
                  'Franquias',
                  'Captação de Investimento',
                  'Cibersegurança',
                  'Produtividade',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4 text-sm text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      name="mentorshipThemes"
                      value={item}
                      defaultChecked={dados.mentorshipThemes.includes(item)}
                      className="accent-yellow-500"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <div className="mt-5">
                <label className={labelClass}>
                  Qual problema quer resolver em 90 dias?
                </label>
                <textarea
                  name="singleProblem90Days"
                  rows={4}
                  defaultValue={dados.singleProblem90Days}
                  className={textareaClass}
                />
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-lg font-black text-yellow-500">
                7. Perfil Comportamental & Preferências
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-4">
                {[
                  'Conversas estratégicas',
                  'Frameworks',
                  'Exercícios práticos',
                  'Estudos de caso',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4 text-sm text-zinc-300"
                  >
                    <input
                      type="radio"
                      name="learningPreference"
                      value={item}
                      defaultChecked={dados.learningPreference === item}
                      className="accent-yellow-500"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Estilo de mentor ideal</label>
                  <input
                    name="mentorStylePreference"
                    defaultValue={dados.mentorStylePreference}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Frequência desejada</label>
                  <input
                    name="desiredFrequency"
                    defaultValue={dados.desiredFrequency}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 z-20 flex items-center justify-end gap-4 border-t border-zinc-800 bg-[#070707]/95 py-5 backdrop-blur">
              <button
                type="button"
                className="h-12 rounded-xl border border-zinc-800 px-6 text-sm font-bold text-zinc-300 transition hover:bg-zinc-900"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="h-12 rounded-xl bg-yellow-500 px-8 text-sm font-black text-black transition hover:bg-yellow-400"
              >
                Salvar Alterações
              </button>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
}