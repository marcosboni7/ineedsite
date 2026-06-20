'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

function RichTextBox({
  name,
  value,
  onChange,
  placeholder,
}: {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#101010]">
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder || 'Campo opcional. Preencha somente se quiser.'}
        className="min-h-[350px] w-full resize-none bg-[#0b0b0b] px-6 py-5 text-sm leading-7 text-white outline-none placeholder:text-zinc-600"
      />
    </div>
  );
}

export default function CadastroMentoradoPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState<Record<string, any>>({
    name: '',
    email: '',
    password: '',
    avatarUrl: '',
    whatsapp: '',
    linkedin: '',
    instagram: '',
    city: '',
    country: '',
    bio: '',

    companyName: '',
    foundationYear: '',
    businessSector: '',
    businessModel: [],
    currentStage: '',
    employeesCount: '',
    annualRevenue: '',
    operatingCountries: '',
    companyWebsite: '',

    mainExperience: '',
    experienceYears: '',
    hasFailedCompany: '',
    hasOtherBusinesses: '',
    mainResult: '',
    mainChallenge: '',

    maturityStrategy: 3,
    maturityMarketing: 3,
    maturitySales: 3,
    maturityLeadership: 3,
    maturityFinance: 3,
    maturityTechnology: 3,
    maturityPeopleManagement: 3,
    maturityFundraising: 3,
    maturityProcesses: 3,
    maturityAI: 3,

    objectives: [],
    whereIn12Months: '',

    mentorshipThemes: [],
    singleProblem90Days: '',

    learningPreference: '',
    mentorStylePreference: '',
    desiredFrequency: '',

    acceptedTerms: false,
    acceptedLgpd: false,
    acceptedImageUse: false,
    acceptedMarketing: false,
  });

  const inputClass =
    'h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const textareaClass =
    'w-full resize-none rounded-xl border border-zinc-800 bg-[#101010] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const labelClass = 'mb-2 block text-sm font-medium text-zinc-400';

  const optionClass =
    'flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-800 bg-[#101010] p-4 text-sm text-zinc-300 transition hover:border-yellow-500/40 hover:bg-yellow-500/[0.03]';

  const activeOptionClass =
    'flex cursor-pointer items-center gap-3 rounded-xl border border-yellow-500/50 bg-yellow-500/10 p-4 text-sm text-white transition';

  const optionalText = (
    <span className="ml-2 text-xs font-normal text-zinc-600">(opcional)</span>
  );

  const businessModelOptions = [
    {
      title: 'Negócio físico',
      desc: 'Loja, escritório, clínica, restaurante ou operação presencial.',
    },
    {
      title: 'Negócio digital',
      desc: 'SaaS, infoproduto, e-commerce, marketplace ou serviço online.',
    },
    {
      title: 'Negócio híbrido',
      desc: 'Combinação de operação física com canais digitais.',
    },
  ];

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleAvatarFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Selecione apenas arquivo de imagem.');
      return;
    }

    if (file.size > 1024 * 1024) {
      setError('A imagem precisa ter no máximo 1MB.');
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        avatarUrl: String(reader.result || ''),
      }));

      setError(null);
    };

    reader.readAsDataURL(file);
  }

  function handleArrayToggle(item: string, fieldName: string) {
    const currentList = (formData[fieldName] as string[]) || [];

    if (currentList.includes(item)) {
      setFormData((prev) => ({
        ...prev,
        [fieldName]: currentList.filter((i) => i !== item),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [fieldName]: [...currentList, item],
      }));
    }
  }

  function validateStep() {
    return null;
  }

  function nextStep() {
    setError(null);
    setStep((p) => Math.min(p + 1, 7));
  }

  function prevStep() {
    setError(null);
    setStep((p) => Math.max(p - 1, 1));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    const avatarFinal = String(formData.avatarUrl || '').trim();

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: 'MENTORADO',

      avatarUrl: avatarFinal,
      avatar: avatarFinal,
      image: avatarFinal,
      imageUrl: avatarFinal,

      profileData: {
        avatarUrl: avatarFinal,
        avatar: avatarFinal,
        image: avatarFinal,
        imageUrl: avatarFinal,
        foto: avatarFinal,
        photo: avatarFinal,

        whatsapp: formData.whatsapp,
        linkedin: formData.linkedin,
        instagram: formData.instagram,
        city: formData.city,
        country: formData.country,
        bio: formData.bio,

        companyName: formData.companyName,
        foundingYear: Number(formData.foundationYear) || null,
        industry: formData.businessSector,
        businessModel: JSON.stringify(formData.businessModel || []),
        currentStage: formData.currentStage,
        employeeCount: formData.employeesCount,
        annualRevenue: formData.annualRevenue,
        operatingCountries: formData.operatingCountries,
        companyWebsite: formData.companyWebsite,

        mainExperience: formData.mainExperience,
        experienceYears: Number(formData.experienceYears) || null,
        hasFailedCompany: formData.hasFailedCompany,
        hasOtherBusinesses: formData.hasOtherBusinesses,
        biggestResult: formData.mainResult,
        biggestDesafio: formData.mainChallenge,

        maturityDiagnostic: {
          strategy: formData.maturityStrategy,
          marketing: formData.maturityMarketing,
          sales: formData.maturitySales,
          leadership: formData.maturityLeadership,
          finance: formData.maturityFinance,
          technology: formData.maturityTechnology,
          peopleManagement: formData.maturityPeopleManagement,
          fundraising: formData.maturityFundraising,
          processes: formData.maturityProcesses,
          ai: formData.maturityAI,
        },

        wantedMentorshipAreas: formData.mentorshipThemes || [],
        objective: formData.whereIn12Months,
        objectives: formData.objectives || [],
        singleProblem90Days: formData.singleProblem90Days,

        learningPreference: formData.learningPreference,
        mentorStylePreference: formData.mentorStylePreference,
        desiredFrequency: formData.desiredFrequency,

        acceptedTerms: formData.acceptedTerms,
        acceptedLgpd: formData.acceptedLgpd,
        acceptedImageUse: formData.acceptedImageUse,
        acceptedMarketing: formData.acceptedMarketing,
      },
    };

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || data?.details || 'Erro ao cadastrar mentorado.');
      }

      setSuccessMessage('Mentorado cadastrado com sucesso! Redirecionando...');

      setTimeout(() => {
        router.push('/mentorados');
        router.refresh();
      }, 1200);
    } catch (err: any) {
      setError(err.message || 'Erro ao cadastrar mentorado.');
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <div className="grid min-h-screen lg:grid-cols-[360px_1fr]">
        <aside className="relative hidden overflow-hidden border-r border-yellow-500/10 bg-[#090909] p-10 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(234,179,8,0.14),transparent_35%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-500/25 bg-yellow-500/10">
                <span className="text-lg font-black text-yellow-400">H</span>
              </div>
              <span className="text-sm font-semibold uppercase tracking-[0.28em] text-yellow-400">
                Founder
              </span>
            </div>

            <div className="mt-20">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-yellow-500/80">
                Cadastro de Mentorado
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight">
                Crie seu perfil de fundador.
              </h1>

              <p className="mt-5 text-sm leading-6 text-zinc-500">
                Nenhum campo é obrigatório. Preencha somente as informações que quiser.
              </p>
            </div>
          </div>

          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-zinc-500">Progresso</span>
              <span className="font-semibold text-yellow-400">{step}/7</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-yellow-500 transition-all duration-300"
                style={{ width: `${(step / 7) * 100}%` }}
              />
            </div>
          </div>
        </aside>

        <section className="relative flex min-h-screen items-center justify-center px-5 py-8 sm:px-8 lg:px-12">
          <div className="relative z-10 w-full max-w-5xl">
            <div className="mb-8 flex flex-col gap-5 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-yellow-400">
                  Área do Empreendedor
                </p>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Cadastro de Mentorado
                </h1>

                <p className="mt-3 text-sm text-zinc-500">
                  Você não precisa preencher tudo agora. Todos os campos são opcionais.
                </p>
              </div>

              <div className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-400">
                Passo {step} de 7
              </div>
            </div>

            {error && (
              <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400">
                ⚠️ {error}
              </div>
            )}

            {successMessage && (
              <div className="mb-6 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-400">
                ✅ {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      1. Dados Pessoais
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Todos os campos desta etapa são opcionais.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-zinc-800 bg-[#101010] p-5">
                    <label className={labelClass}>Foto de perfil {optionalText}</label>

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-yellow-500/20 bg-[#080808]">
                        {formData.avatarUrl ? (
                          <img
                            src={formData.avatarUrl}
                            alt="Prévia da foto"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-xs font-semibold text-zinc-600">
                            Sem foto
                          </span>
                        )}
                      </div>

                      <div className="flex-1">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarFile}
                          className="block w-full cursor-pointer rounded-xl border border-zinc-800 bg-[#0b0b0b] text-sm text-zinc-400 file:mr-4 file:h-12 file:border-0 file:bg-yellow-500 file:px-5 file:text-sm file:font-bold file:text-black hover:file:bg-yellow-400"
                        />

                        <p className="mt-2 text-xs leading-5 text-zinc-500">
                          Anexe uma imagem se quiser. Recomendado: JPG, PNG ou WEBP até 1MB.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nome completo {optionalText}</label>
                      <input name="name" value={formData.name} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>E-mail {optionalText}</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Senha de acesso {optionalText}</label>
                      <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>WhatsApp {optionalText}</label>
                      <input name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>LinkedIn {optionalText}</label>
                      <input name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Instagram {optionalText}</label>
                      <input name="instagram" value={formData.instagram} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Cidade {optionalText}</label>
                      <input name="city" value={formData.city} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>País {optionalText}</label>
                      <input name="country" value={formData.country} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Breve Bio {optionalText}</label>
                    <RichTextBox
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="Campo opcional. Conte sua trajetória se quiser..."
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      2. Sobre a Empresa
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Todos os campos desta etapa são opcionais.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nome da empresa {optionalText}</label>
                      <input name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Ano de fundação {optionalText}</label>
                      <input name="foundationYear" type="number" value={formData.foundationYear} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Setor de atuação {optionalText}</label>
                      <input name="businessSector" value={formData.businessSector} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Estágio atual {optionalText}</label>
                      <select name="currentStage" value={formData.currentStage} onChange={handleChange} className={inputClass}>
                        <option value="">Campo opcional</option>
                        <option value="Ideação">Ideação</option>
                        <option value="MVP / Validação">MVP / Validação</option>
                        <option value="Tração">Tração / Operação</option>
                        <option value="Escala">Escala / Growth</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className={labelClass}>Modelo de negócio {optionalText}</label>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {businessModelOptions.map((model) => {
                          const active = formData.businessModel.includes(model.title);

                          return (
                            <button
                              key={model.title}
                              type="button"
                              onClick={() => handleArrayToggle(model.title, 'businessModel')}
                              className={`rounded-2xl border p-5 text-left transition-all ${
                                active
                                  ? 'border-yellow-500 bg-yellow-500/10'
                                  : 'border-zinc-800 bg-[#101010] hover:border-yellow-500/30'
                              }`}
                            >
                              <h3 className="font-semibold text-white">{model.title}</h3>
                              <p className="mt-2 text-sm leading-6 text-zinc-500">{model.desc}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>Número de colaboradores {optionalText}</label>
                      <input name="employeesCount" value={formData.employeesCount} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Faturamento anual {optionalText}</label>
                      <input name="annualRevenue" value={formData.annualRevenue} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Países onde atua {optionalText}</label>
                      <input name="operatingCountries" value={formData.operatingCountries} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Site da empresa {optionalText}</label>
                      <input name="companyWebsite" value={formData.companyWebsite} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      3. Sobre o Founder
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Todos os campos desta etapa são opcionais.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Principal experiência profissional {optionalText}</label>
                      <input name="mainExperience" value={formData.mainExperience} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Anos de experiência {optionalText}</label>
                      <input name="experienceYears" type="number" value={formData.experienceYears} onChange={handleChange} placeholder="Campo opcional" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Você já faliu alguma empresa? {optionalText}</label>
                      <select name="hasFailedCompany" value={formData.hasFailedCompany} onChange={handleChange} className={inputClass}>
                        <option value="">Campo opcional</option>
                        <option value="Sim">Sim</option>
                        <option value="Não">Não</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Já fundou outros negócios? {optionalText}</label>
                      <select name="hasOtherBusinesses" value={formData.hasOtherBusinesses} onChange={handleChange} className={inputClass}>
                        <option value="">Campo opcional</option>
                        <option value="Sim">Sim</option>
                        <option value="Não">Não</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Maior resultado profissional {optionalText}</label>
                    <textarea name="mainResult" value={formData.mainResult} onChange={handleChange} placeholder="Campo opcional" rows={4} className={textareaClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Maior desafio hoje {optionalText}</label>
                    <textarea name="mainChallenge" value={formData.mainChallenge} onChange={handleChange} placeholder="Campo opcional" rows={4} className={textareaClass} />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      4. Diagnóstico de Maturidade
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Esta etapa também é opcional. Pode deixar como está.
                    </p>
                  </div>

                  {[
                    ['Estratégia', 'maturityStrategy'],
                    ['Marketing', 'maturityMarketing'],
                    ['Vendas', 'maturitySales'],
                    ['Liderança', 'maturityLeadership'],
                    ['Finanças', 'maturityFinance'],
                    ['Tecnologia', 'maturityTechnology'],
                    ['Gestão de Pessoas', 'maturityPeopleManagement'],
                    ['Captação de Investimentos', 'maturityFundraising'],
                    ['Processos', 'maturityProcesses'],
                    ['Inteligência Artificial', 'maturityAI'],
                  ].map(([label, key]) => (
                    <div key={key} className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#101010] p-4">
                      <span className="text-sm text-zinc-300">{label}</span>

                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setFormData((p) => ({ ...p, [key]: num }))}
                            className={`h-9 w-10 rounded-lg text-xs font-bold ${
                              formData[key] === num
                                ? 'bg-yellow-500 text-black'
                                : 'bg-zinc-900 text-zinc-500'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      5. Objetivos para os Próximos 12 Meses
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Todos os campos desta etapa são opcionais.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      'Aumentar faturamento',
                      'Conseguir investimento',
                      'Validar produto',
                      'Expandir equipe',
                      'Internacionalizar',
                      'Estruturar processos',
                      'Criar conselho consultivo',
                      'Desenvolver liderança',
                    ].map((obj) => {
                      const active = formData.objectives.includes(obj);

                      return (
                        <label key={obj} className={active ? activeOptionClass : optionClass}>
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => handleArrayToggle(obj, 'objectives')}
                            className="h-4 w-4 accent-yellow-500"
                          />
                          <span>{obj}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div>
                    <label className={labelClass}>Onde deseja estar nos próximos 12 meses? {optionalText}</label>
                    <textarea name="whereIn12Months" value={formData.whereIn12Months} onChange={handleChange} placeholder="Campo opcional" rows={5} className={textareaClass} />
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      6. Match com Mentores
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Todos os campos desta etapa são opcionais.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                    ].map((theme) => {
                      const active = formData.mentorshipThemes.includes(theme);

                      return (
                        <label key={theme} className={active ? activeOptionClass : optionClass}>
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => handleArrayToggle(theme, 'mentorshipThemes')}
                            className="h-4 w-4 accent-yellow-500"
                          />
                          <span>{theme}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div>
                    <label className={labelClass}>Qual problema quer resolver em 90 dias? {optionalText}</label>
                    <textarea name="singleProblem90Days" value={formData.singleProblem90Days} onChange={handleChange} placeholder="Campo opcional" rows={5} className={textareaClass} />
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-yellow-400">
                      7. Perfil Comportamental & Autorizações
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      Todos os campos desta etapa são opcionais.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      'Conversas estratégicas',
                      'Frameworks',
                      'Exercícios práticos',
                      'Estudos de caso',
                    ].map((pref) => {
                      const active = formData.learningPreference === pref;

                      return (
                        <label key={pref} className={active ? activeOptionClass : optionClass}>
                          <input
                            type="radio"
                            name="learningPreference"
                            checked={active}
                            value={pref}
                            onChange={handleChange}
                            className="accent-yellow-500"
                          />
                          <span>{pref}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Estilo de mentor {optionalText}</label>
                      <select name="mentorStylePreference" value={formData.mentorStylePreference} onChange={handleChange} className={inputClass}>
                        <option value="">Campo opcional</option>
                        <option value="Direto e Prático">Direto e Prático</option>
                        <option value="Questionador / Provocador">Questionador / Provocador</option>
                        <option value="Conselheiro / Empático">Conselheiro / Empático</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Frequência desejada {optionalText}</label>
                      <select name="desiredFrequency" value={formData.desiredFrequency} onChange={handleChange} className={inputClass}>
                        <option value="">Campo opcional</option>
                        <option value="Semanal">Semanal</option>
                        <option value="Quinzenal">Quinzenal</option>
                        <option value="Mensal">Mensal</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className={optionClass}>
                      <input type="checkbox" name="acceptedTerms" checked={formData.acceptedTerms} onChange={handleChange} className="h-5 w-5 accent-yellow-500" />
                      <span>Li e concordo com os Termos de Uso e a Política de Privacidade. <span className="text-zinc-600">(opcional)</span></span>
                    </label>

                    <label className={optionClass}>
                      <input type="checkbox" name="acceptedLgpd" checked={formData.acceptedLgpd} onChange={handleChange} className="h-5 w-5 accent-yellow-500" />
                      <span>Autorizo o tratamento dos meus dados pessoais conforme a LGPD. <span className="text-zinc-600">(opcional)</span></span>
                    </label>

                    <label className={optionClass}>
                      <input type="checkbox" name="acceptedImageUse" checked={formData.acceptedImageUse} onChange={handleChange} className="h-5 w-5 accent-yellow-500" />
                      <span>Autorizo o uso da minha imagem, nome e depoimentos. <span className="text-zinc-600">(opcional)</span></span>
                    </label>

                    <label className={optionClass}>
                      <input type="checkbox" name="acceptedMarketing" checked={formData.acceptedMarketing} onChange={handleChange} className="h-5 w-5 accent-yellow-500" />
                      <span>Aceito receber novidades, eventos e oportunidades por e-mail. <span className="text-zinc-600">(opcional)</span></span>
                    </label>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-zinc-800 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="h-12 rounded-xl border border-zinc-800 px-6 text-sm font-semibold text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-900"
                  >
                    Voltar
                  </button>
                ) : (
                  <div />
                )}

                {step < 7 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="h-12 rounded-xl bg-yellow-500 px-7 text-sm font-bold text-black transition hover:bg-yellow-400"
                  >
                    Avançar
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="h-12 rounded-xl bg-yellow-500 px-7 text-sm font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? 'Cadastrando...' : 'Cadastrar Mentorado'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}