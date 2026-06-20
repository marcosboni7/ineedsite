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
        placeholder={placeholder}
        className="min-h-[350px] w-full resize-none bg-[#0b0b0b] px-6 py-5 text-sm leading-7 text-white outline-none placeholder:text-zinc-600"
      />
    </div>
  );
}

export default function EditarMentoradoClient({ initialData }: { initialData: Record<string, any> }) {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Inicializa o estado diretamente com os dados vindos do Prisma (Passo 1)
  const [formData, setFormData] = useState<Record<string, any>>(initialData);

  const inputClass =
    'h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const textareaClass =
    'w-full resize-none rounded-xl border border-zinc-800 bg-[#101010] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const labelClass = 'mb-2 block text-sm font-medium text-zinc-400';

  const optionClass =
    'flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-800 bg-[#101010] p-4 text-sm text-zinc-300 transition hover:border-yellow-500/40 hover:bg-yellow-500/[0.03]';

  const activeOptionClass =
    'flex cursor-pointer items-center gap-3 rounded-xl border border-yellow-500/50 bg-yellow-500/10 p-4 text-sm text-white transition';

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
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
    if (step === 1) {
      if (!formData.name?.trim()) return 'O nome completo é obrigatório.';
      if (!formData.whatsapp?.trim()) return 'O WhatsApp é obrigatório.';
      if (!formData.bio?.trim()) return 'A biografia profissional é obrigatória.';
    }

    if (step === 2) {
      if (!formData.companyName?.trim()) return 'Insira o nome da sua empresa.';
      if (!formData.businessSector?.trim()) return 'Selecione ou digite o setor de atuação.';
      if (!formData.currentStage) return 'Selecione o estágio atual do negócio.';
      if (!formData.businessModel || formData.businessModel.length === 0) {
        return 'Selecione ao menos um modelo de negócio.';
      }
    }

    if (step === 3) {
      if (!formData.mainExperience?.trim()) return 'Preencha sua principal experiência.';
      if (!formData.experienceYears) return 'Informe os anos de experiência.';
      if (!formData.hasFailedCompany) return 'Responda se já faliu alguma empresa.';
      if (!formData.hasOtherBusinesses) return 'Responda se já fundou outros negócios.';
      if (!formData.mainChallenge?.trim()) {
        return 'Por favor, descreva o seu maior desafio atual.';
      }
    }

    if (step === 5) {
      if (!formData.objectives || formData.objectives.length === 0) {
        return 'Selecione ao menos um objetivo para os próximos 12 meses.';
      }
      if (!formData.whereIn12Months?.trim()) {
        return 'Descreva onde deseja estar nos próximos 12 meses.';
      }
    }

    if (step === 6) {
      if (!formData.mentorshipThemes || formData.mentorshipThemes.length === 0) {
        return 'Selecione ao menos um tema que deseja mentoria.';
      }
      if (!formData.singleProblem90Days?.trim()) {
        return 'Informe qual problema prioritário gostaria de resolver em 90 dias.';
      }
    }

    if (step === 7) {
      if (!formData.learningPreference) return 'Selecione sua preferência de aprendizado.';
      if (!formData.mentorStylePreference) return 'Selecione o estilo de mentor ideal.';
      if (!formData.desiredFrequency) return 'Selecione a frequência das mentorias.';
    }

    return null;
  }

  function nextStep() {
    const stepValidationError = validateStep();

    if (stepValidationError) {
      setError(stepValidationError);
      return;
    }

    setError(null);
    setStep((p) => p + 1);
  }

  function prevStep() {
    setError(null);
    setStep((p) => p - 1);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    const finalValidationError = validateStep();

    if (finalValidationError) {
      setError(finalValidationError);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/mentorados/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || 'Erro ao atualizar perfil.');
      }

      setSuccessMessage('Perfil atualizado com sucesso!');

      setTimeout(() => {
        router.push('/mentorados');
        router.refresh();
      }, 1200);
    } catch (err: any) {
      setError(err.message || 'Erro ao atualizar perfil.');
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
                Configurações da Conta
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight">
                Edite seu perfil de fundador.
              </h1>

              <p className="mt-5 text-sm leading-6 text-zinc-500">
                Mantenha suas informações e métricas de negócio sempre atualizadas.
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
                  Editar Perfil de Mentorado
                </h1>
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
                  <h2 className="text-xl font-bold text-yellow-400">1. Dados Pessoais</h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nome completo *</label>
                      <input name="name" value={formData.name} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>E-mail (Não alterável)</label>
                      <input name="email" type="email" value={formData.email} disabled className={`${inputClass} opacity-40 cursor-not-allowed`} />
                    </div>

                    <div>
                      <label className={labelClass}>WhatsApp *</label>
                      <input name="whatsapp" value={formData.whatsapp} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>LinkedIn</label>
                      <input name="linkedin" value={formData.linkedin} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Instagram</label>
                      <input name="instagram" value={formData.instagram} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Cidade</label>
                      <input name="city" value={formData.city} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>País</label>
                      <input name="country" value={formData.country} onChange={handleChange} className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Breve Bio *</label>
                    <RichTextBox
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">2. Sobre a Empresa</h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nome da empresa *</label>
                      <input name="companyName" value={formData.companyName} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Ano de fundação</label>
                      <input name="foundationYear" type="number" value={formData.foundationYear} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Setor de atuação *</label>
                      <input name="businessSector" value={formData.businessSector} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Estágio atual *</label>
                      <select name="currentStage" value={formData.currentStage} onChange={handleChange} className={inputClass}>
                        <option value="">Selecione...</option>
                        <option value="Ideação">Ideação</option>
                        <option value="MVP / Validação">MVP / Validação</option>
                        <option value="Tração">Tração / Operação</option>
                        <option value="Escala">Escala / Growth</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className={labelClass}>Modelo de negócio *</label>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {businessModelOptions.map((model) => {
                          const active = formData.businessModel?.includes(model.title);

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
                      <label className={labelClass}>Número de colaboradores</label>
                      <input name="employeesCount" value={formData.employeesCount} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Faturamento anual</label>
                      <input name="annualRevenue" value={formData.annualRevenue} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Países onde atua</label>
                      <input name="operatingCountries" value={formData.operatingCountries} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Site da empresa</label>
                      <input name="companyWebsite" value={formData.companyWebsite} onChange={handleChange} className={inputClass} />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">3. Sobre o Founder</h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Principal experiência profissional *</label>
                      <input name="mainExperience" value={formData.mainExperience} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Anos de experiência *</label>
                      <input name="experienceYears" type="number" value={formData.experienceYears} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Você já faliu alguma empresa? *</label>
                      <select name="hasFailedCompany" value={formData.hasFailedCompany} onChange={handleChange} className={inputClass}>
                        <option value="">Selecione...</option>
                        <option value="Sim">Sim</option>
                        <option value="Não">Não</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Já fundou outros negócios? *</label>
                      <select name="hasOtherBusinesses" value={formData.hasOtherBusinesses} onChange={handleChange} className={inputClass}>
                        <option value="">Selecione...</option>
                        <option value="Sim">Sim</option>
                        <option value="Não">Não</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Maior resultado profissional</label>
                    <textarea name="mainResult" value={formData.mainResult} onChange={handleChange} rows={4} className={textareaClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Maior desafio hoje *</label>
                    <textarea name="mainChallenge" value={formData.mainChallenge} onChange={handleChange} rows={4} className={textareaClass} />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">4. Diagnóstico de Maturidade</h2>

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
                  <h2 className="text-xl font-bold text-yellow-400">5. Objetivos para os Próximos 12 Meses</h2>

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
                      const active = formData.objectives?.includes(obj);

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
                    <label className={labelClass}>Onde deseja estar nos próximos 12 meses? *</label>
                    <textarea name="whereIn12Months" value={formData.whereIn12Months} onChange={handleChange} rows={5} className={textareaClass} />
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">6. Match com Mentores</h2>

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
                      const active = formData.mentorshipThemes?.includes(theme);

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
                    <label className={labelClass}>Qual problema quer resolver em 90 dias? *</label>
                    <textarea name="singleProblem90Days" value={formData.singleProblem90Days} onChange={handleChange} rows={5} className={textareaClass} />
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">7. Perfil Comportamental & Preferências</h2>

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
                      <label className={labelClass}>Estilo de mentor *</label>
                      <select name="mentorStylePreference" value={formData.mentorStylePreference} onChange={handleChange} className={inputClass}>
                        <option value="">Selecione...</option>
                        <option value="Direto e Prático">Direto e Prático</option>
                        <option value="Questionador / Provocador">Questionador / Provocador</option>
                        <option value="Conselheiro / Empático">Conselheiro / Empático</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Frequência desejada *</label>
                      <select name="desiredFrequency" value={formData.desiredFrequency} onChange={handleChange} className={inputClass}>
                        <option value="">Selecione...</option>
                        <option value="Semanal">Semanal</option>
                        <option value="Quinzenal">Quinzenal</option>
                        <option value="Mensal">Mensal</option>
                      </select>
                    </div>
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

                <div className="flex items-center gap-4">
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
                      {loading ? 'Salvando Perfil...' : 'Salvar Alterações'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}