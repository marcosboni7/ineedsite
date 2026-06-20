'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import Header from '@/components/Header';
import { useSearchParams } from 'next/navigation';

type RichTextEditorProps = {
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  rows?: number;
  placeholder?: string;
};

function RichTextEditor({
  name,
  value,
  onChange,
  rows = 4,
  placeholder = '',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  function runCommand(command: string, commandValue?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    onChange(name, editorRef.current?.innerHTML || '');
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b0b] transition focus-within:border-yellow-500/70 focus-within:ring-4 focus-within:ring-yellow-500/10">
      <div className="flex flex-wrap items-center gap-1 border-b border-zinc-800 bg-[#111] px-3 py-2">
        {[
          ['B', 'bold'],
          ['I', 'italic'],
          ['U', 'underline'],
          ['• Lista', 'insertUnorderedList'],
          ['1. Lista', 'insertOrderedList'],
          ['↶', 'undo'],
          ['↷', 'redo'],
        ].map(([label, cmd]) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="h-8 rounded-lg px-3 text-xs font-bold text-zinc-400 transition hover:bg-yellow-500/10 hover:text-yellow-400"
          >
            {label}
          </button>
        ))}
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={(e) => onChange(name, e.currentTarget.innerHTML)}
        className="px-4 py-4 text-sm leading-7 text-white outline-none empty:before:text-zinc-600 empty:before:content-[attr(data-placeholder)]"
        style={{ minHeight: `${Math.max(rows * 42, 140)}px` }}
      />
    </div>
  );
}

// Criamos um componente interno para isolar o uso do useSearchParams
function EditarPerfilMentorForm() {
  const searchParams = useSearchParams();
  const adminSelectedId = searchParams.get('id');

  const [activeTab, setActiveTab] = useState('pessoal');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [userId, setUserId] = useState('');

  const [formData, setFormData] = useState<Record<string, any>>({
    name: '',
    email: '',
    avatar: '',
    professionalName: '',
    whatsapp: '',
    city: '',
    country: '',
    languages: '',
    linkedin: '',
    instagram: '',
    website: '',
    bio: '',
    mission: '',
    videoUrl: '',
    pitchReason: '',
    currentRole: '',
    currentCompany: '',
    experienceTime: '',
    hasFoundedCompanies: 'Não',
    foundedCompaniesCount: 0,
    hasSoldCompanies: 'Não',
    hasRaisedInvestment: 'Não',
    hasLedTeams: 'Não',
    ledPeopleCount: 0,
    otherSpecialties: '',
    mainResults: '',
    mentorshipYears: 0,
    mentoredPeopleCount: '0-10',
    mentoredCompaniesCount: 0,
    hasIncubatorHistory: 'Não',
    incubatorsList: '',
    workPreference: '',
    idealFrequency: '',
    format: '',
    idealRevenue: '',
    availableHoursPerMonth: 0,
    simultaneousMentorees: 0,
    timezone: 'GMT-3',
    publishedBooks: '',
    certifications: '',
    talks: '',
    eventsParticipation: '',
    teachingInstitutions: '',
    mediaAppearances: '',
    nonNegotiableValues: '',
    legacy: '',
    mostImportantQuestion: '',
    mentorshipType: 'Gratuita',
    calendarLink: '',
    urgentMentorshipLink: '',
    acceptedTerms: false,
    acceptedLgpd: false,
    acceptedImageUse: false,
    acceptedMarketing: false,
  });

  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedStages, setSelectedStages] = useState<string[]>([]);

  const tabs = [
    { id: 'pessoal', label: 'Dados Pessoais', step: '01' },
    { id: 'apresentacao', label: 'Apresentação', step: '02' },
    { id: 'experiencia', label: 'Trajetória', step: '03' },
    { id: 'especialidades', label: 'Especialidades', step: '04' },
    { id: 'resultados', label: 'Resultados', step: '05' },
    { id: 'historico_mentoria', label: 'Histórico', step: '06' },
    { id: 'estilo_mentoria', label: 'Estilo', step: '07' },
    { id: 'publico_valores', label: 'Valores', step: '08' },
    { id: 'capacidade', label: 'Capacidade', step: '09' },
    { id: 'links_canais', label: 'Links', step: '10' },
    { id: 'termos_lgpd', label: 'LGPD', step: '11' },
  ];

  const inputClass =
    'h-12 w-full rounded-xl border border-zinc-800 bg-[#0b0b0b] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const labelClass =
    'mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500';

  const boxClass =
    'flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4 transition hover:border-yellow-500/40 hover:bg-yellow-500/[0.04]';

  useEffect(() => {
    async function loadLoggedUser() {
      if (adminSelectedId) {
        setUserId(adminSelectedId);
        return;
      }

      try {
        const res = await fetch('/api/auth/me', {
          method: 'GET',
          cache: 'no-store',
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || 'Usuário não autenticado.');
          return;
        }

        const loggedUserId =
          data.user?.id || data.user?.sub || data.id || data.userId || '';

        if (!loggedUserId) {
          setError('ID do usuário não encontrado.');
          return;
        }

        setUserId(loggedUserId);

        setFormData((prev) => ({
          ...prev,
          name: data.user?.name || prev.name || '',
          email: data.user?.email || prev.email || '',
          avatar: data.user?.image || prev.avatar || '',
        }));
      } catch {
        setError('Erro ao carregar usuário logado.');
      }
    }

    loadLoggedUser();
  }, [adminSelectedId]);

  useEffect(() => {
    async function loadMentorData() {
      if (!userId) return;

      try {
        const res = await fetch(`/api/mentores?userId=${userId}`, {
          cache: 'no-store',
        });

        if (!res.ok) return;

        const data = await res.json();
        const profile = data.profileData || data;

        setFormData((prev) => ({
          ...prev,
          ...profile,
          name: profile.name || data.name || prev.name || '',
          email: profile.email || data.email || prev.email || '',
          avatar: profile.avatar || profile.avatarUrl || data.image || prev.avatar || '',
        }));

        setSelectedSpecialties(profile.specialties || []);
        setSelectedStyles(profile.mentorshipStyles || []);
        setSelectedStages(profile.businessStage || []);
      } catch {
        console.error('Erro ao buscar dados do perfil.');
      }
    }

    loadMentorData();
  }, [userId]);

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

  function handleRichTextChange(name: string, value: string) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value;
    value = value.replace(/[^\d+\-\s()]/g, '');

    if (value.includes('+')) {
      value = '+' + value.replace(/\+/g, '');
    }

    setFormData((prev) => ({ ...prev, whatsapp: value }));
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('A imagem deve ter no máximo 5MB.');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const dataToSend = new FormData();
      dataToSend.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: dataToSend,
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Erro no upload.');

      setFormData((prev) => ({ ...prev, avatar: data.url }));
      setSuccess('Foto alterada com sucesso. Salve para confirmar.');
    } catch (err: any) {
      setError(err.message || 'Erro ao processar imagem.');
    } finally {
      setUploading(false);
    }
  }

  function handleCheckboxChange(
    item: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!userId) {
      setError('Usuário não autenticado. Faça login novamente.');
      return;
    }

    setLoading(true);

    const payload = {
      ...formData,
      userId,
      foundedCompaniesCount: Number(formData.foundedCompaniesCount) || 0,
      ledPeopleCount: Number(formData.ledPeopleCount) || 0,
      mentorshipYears: Number(formData.mentorshipYears) || 0,
      mentoredCompaniesCount: Number(formData.mentoredCompaniesCount) || 0,
      availableHoursPerMonth: Number(formData.availableHoursPerMonth) || 0,
      simultaneousMentorees: Number(formData.simultaneousMentorees) || 0,
      specialties: selectedSpecialties,
      mentorshipStyles: selectedStyles,
      businessStage: selectedStages,
    };

    try {
      const response = await fetch('/api/mentores', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileData: payload }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Erro ao atualizar perfil.');

      setSuccess('Perfil updated com sucesso!');
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar alterações.');
    } finally {
      setLoading(false);
    }
  }

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <Header />

      <section className="border-b border-zinc-900 bg-[#090909] px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.35em] text-yellow-500">
              {adminSelectedId ? 'Painel Administrativo' : 'Configurações'}
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight md:text-5xl">
              {adminSelectedId ? 'Editar Perfil do Mentor' : 'Meu Perfil Profissional'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">
              {adminSelectedId 
                ? `A alterar as informações públicas do mentor: ${formData.name || formData.email}`
                : 'Edite suas informações públicas de mentor, experiência, áreas de atuação, disponibilidade e canais de atendimento.'
              }
            </p>
          </div>
        </div>
      </section>

      {adminSelectedId && (
        <div className="mx-auto max-w-7xl px-6 pt-6 md:px-10">
          <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 px-5 py-4 text-sm font-semibold text-yellow-400 shadow-lg">
            ⚡ Modo Admin Ativo: Estás a editar as informações diretamente no perfil do mentor.
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:px-10 xl:grid-cols-[320px_1fr]">
        <aside className="hidden xl:block">
          <div className="sticky top-6 space-y-4">
            <div className="rounded-3xl border border-zinc-800 bg-[#101010] p-5">
              <div className="flex items-center gap-4 border-b border-zinc-800 pb-5">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b0b]">
                  {formData.avatar ? (
                    <img src={formData.avatar} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-xl font-black text-yellow-500">
                      {(formData.name || 'U').charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-white">
                    {formData.professionalName || formData.name || 'Mentor'}
                  </p>
                  <p className="truncate text-xs text-zinc-500">
                    {formData.email || 'Sem e-mail'}
                  </p>
                </div>
              </div>

              <nav className="mt-5 space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setError(null);
                      setSuccess(null);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition ${
                      activeTab === tab.id
                        ? 'border-yellow-500/40 bg-yellow-500 text-black'
                        : 'border-zinc-800 bg-[#0b0b0b] text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-black ${
                        activeTab === tab.id
                          ? 'bg-black text-yellow-500'
                          : 'bg-zinc-900 text-zinc-500'
                      }`}
                    >
                      {tab.step}
                    </span>
                    <span className="font-bold">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        <form onSubmit={handleSave} className="min-w-0 space-y-6">
          <div className="rounded-3xl border border-zinc-800 bg-[#101010] p-6 md:p-8">
            <div className="flex flex-col gap-4 border-b border-zinc-800 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-500">
                  Etapa {activeTabData?.step}
                </p>
                <h2 className="mt-2 text-2xl font-black text-white">
                  {activeTabData?.label}
                </h2>
              </div>

              <div className="flex gap-2 overflow-x-auto xl:hidden">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`h-9 shrink-0 rounded-lg px-3 text-xs font-black ${
                      activeTab === tab.id
                        ? 'bg-yellow-500 text-black'
                        : 'bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    {tab.step}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400">
                ⚠️ {error}
              </div>
            )}

            {success && (
              <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-400">
                ✅ {success}
              </div>
            )}

            <div className="mt-8">
              {activeTab === 'pessoal' && (
                <div className="space-y-7">
                  <div className="flex flex-col gap-6 rounded-2xl border border-zinc-800 bg-[#0b0b0b] p-5 md:flex-row md:items-center">
                    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-zinc-800 bg-[#101010]">
                      {formData.avatar ? (
                        <img src={formData.avatar} alt="Preview" className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-3xl font-black text-yellow-500">
                          {(formData.name || 'U').charAt(0).toUpperCase()}
                        </span>
                      )}

                      {uploading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-[10px] font-black text-yellow-400">
                          ENVIANDO
                        </div>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Foto de Perfil</label>
                      <p className="mb-3 text-sm text-zinc-500">
                        Use uma imagem nítida e profissional. Tamanho máximo: 5MB.
                      </p>

                      <label className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-yellow-500 px-5 text-sm font-black text-black transition hover:bg-yellow-400">
                        {uploading ? 'Enviando...' : 'Substituir foto'}
                        <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nome Completo</label>
                      <input name="name" value={formData.name || ''} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Nome Profissional</label>
                      <input name="professionalName" value={formData.professionalName || ''} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>E-mail</label>
                      <input name="email" value={formData.email || ''} onChange={handleChange} disabled className={`${inputClass} opacity-50`} />
                    </div>

                    <div>
                      <label className={labelClass}>WhatsApp / Telefone</label>
                      <input name="whatsapp" value={formData.whatsapp || ''} onChange={handlePhoneChange} placeholder="+55 11 99999-9999" className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Cidade</label>
                      <input name="city" value={formData.city || ''} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>País</label>
                      <input name="country" value={formData.country || ''} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Idiomas</label>
                      <input name="languages" value={formData.languages || ''} onChange={handleChange} placeholder="Português, Inglês..." className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Website</label>
                      <input name="website" value={formData.website || ''} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>LinkedIn</label>
                      <input name="linkedin" value={formData.linkedin || ''} onChange={handleChange} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelClass}>Instagram</label>
                      <input name="instagram" value={formData.instagram || ''} onChange={handleChange} className={inputClass} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'apresentacao' && (
                <div className="space-y-6">
                  <div>
                    <label className={labelClass}>Quem é você? Bio</label>
                    <RichTextEditor name="bio" value={formData.bio || ''} onChange={handleRichTextChange} rows={5} />
                  </div>

                  <div>
                    <label className={labelClass}>Sua missão como mentor</label>
                    <RichTextEditor name="mission" value={formData.mission || ''} onChange={handleRichTextChange} rows={5} />
                  </div>

                  <div>
                    <label className={labelClass}>Link do vídeo de apresentação</label>
                    <input name="videoUrl" value={formData.videoUrl || ''} onChange={handleChange} placeholder="https://youtube.com/..." className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Por que escolher você?</label>
                    <RichTextEditor name="pitchReason" value={formData.pitchReason || ''} onChange={handleRichTextChange} rows={4} />
                  </div>
                </div>
              )}

              {activeTab === 'experiencia' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Cargo Atual</label>
                    <input name="currentRole" value={formData.currentRole || ''} onChange={handleChange} className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Empresa Atual</label>
                    <input name="currentCompany" value={formData.currentCompany || ''} onChange={handleChange} className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Tempo de Experiência</label>
                    <select name="experienceTime" value={formData.experienceTime || ''} onChange={handleChange} className={inputClass}>
                      <option value="">Selecione...</option>
                      <option value="1-5">1 a 5 anos</option>
                      <option value="5-10">5 a 10 anos</option>
                      <option value="10+">Mais de 10 anos</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Já fundou empresas?</label>
                    <select name="hasFoundedCompanies" value={formData.hasFoundedCompanies || 'Não'} onChange={handleChange} className={inputClass}>
                      <option value="Não">Não</option>
                      <option value="Sim">Sim</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Quantas empresas fundou?</label>
                    <input name="foundedCompaniesCount" value={formData.foundedCompaniesCount || 0} onChange={handleChange} type="number" className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Já vendeu empresas?</label>
                    <select name="hasSoldCompanies" value={formData.hasSoldCompanies || 'Não'} onChange={handleChange} className={inputClass}>
                      <option value="Não">Não</option>
                      <option value="Sim">Sim</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Já captou investimentos?</label>
                    <select name="hasRaisedInvestment" value={formData.hasRaisedInvestment || 'Não'} onChange={handleChange} className={inputClass}>
                      <option value="Não">Não</option>
                      <option value="Sim">Sim</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Já liderou equipes?</label>
                    <select name="hasLedTeams" value={formData.hasLedTeams || 'Não'} onChange={handleChange} className={inputClass}>
                      <option value="Não">Não</option>
                      <option value="Sim">Sim</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Pessoas lideradas</label>
                    <input name="ledPeopleCount" value={formData.ledPeopleCount || 0} onChange={handleChange} type="number" className={inputClass} />
                  </div>
                </div>
              )}

              {activeTab === 'especialidades' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                    {['Estratégia', 'Liderança', 'Marketing', 'Vendas', 'Finanças', 'Startups', 'Tecnologia', 'Inovação'].map((spec) => (
                      <label key={spec} className={boxClass}>
                        <input type="checkbox" checked={selectedSpecialties.includes(spec)} onChange={() => handleCheckboxChange(spec, selectedSpecialties, setSelectedSpecialties)} className="h-4 w-4 accent-yellow-500" />
                        <span className="text-sm text-zinc-300">{spec}</span>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label className={labelClass}>Outras especialidades</label>
                    <RichTextEditor name="otherSpecialties" value={formData.otherSpecialties || ''} onChange={handleRichTextChange} rows={4} />
                  </div>
                </div>
              )}

              {activeTab === 'resultados' && (
                <div>
                  <label className={labelClass}>Seus principais resultados profissionais</label>
                  <RichTextEditor name="mainResults" value={formData.mainResults || ''} onChange={handleRichTextChange} rows={8} />
                </div>
              )}

              {activeTab === 'historico_mentoria' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Anos atuando como mentor</label>
                    <input name="mentorshipYears" value={formData.mentorshipYears || 0} onChange={handleChange} type="number" className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Pessoas mentoradas</label>
                    <select name="mentoredPeopleCount" value={formData.mentoredPeopleCount || '0-10'} onChange={handleChange} className={inputClass}>
                      <option value="0-10">Até 10 pessoas</option>
                      <option value="10-50">10 a 50 pessoas</option>
                      <option value="50+">Mais de 50 pessoas</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Empresas mentoradas</label>
                    <input name="mentoredCompaniesCount" value={formData.mentoredCompaniesCount || 0} onChange={handleChange} type="number" className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Passagem por aceleradoras?</label>
                    <select name="hasIncubatorHistory" value={formData.hasIncubatorHistory || 'Não'} onChange={handleChange} className={inputClass}>
                      <option value="Não">Não</option>
                      <option value="Sim">Sim</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>Lista de aceleradoras/incubadoras</label>
                    <input name="incubatorsList" value={formData.incubatorsList || ''} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
              )}

              {activeTab === 'estilo_mentoria' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {['Estratégico', 'Executivo', 'Técnico', 'Inspirador', 'Analítico'].map((style) => (
                      <label key={style} className={boxClass}>
                        <input type="checkbox" checked={selectedStyles.includes(style)} onChange={() => handleCheckboxChange(style, selectedStyles, setSelectedStyles)} className="h-4 w-4 accent-yellow-500" />
                        <span className="text-sm text-zinc-300">{style}</span>
                      </label>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <input name="workPreference" value={formData.workPreference || ''} onChange={handleChange} placeholder="Preferência de trabalho" className={inputClass} />
                    <input name="idealFrequency" value={formData.idealFrequency || ''} onChange={handleChange} placeholder="Frequência ideal" className={inputClass} />
                    <input name="format" value={formData.format || ''} onChange={handleChange} placeholder="Formato" className={inputClass} />
                  </div>
                </div>
              )}

              {activeTab === 'publico_valores' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {['Ideia', 'MVP', 'Validação', 'Tração', 'Escala'].map((stage) => (
                      <label key={stage} className={boxClass}>
                        <input type="checkbox" checked={selectedStages.includes(stage)} onChange={() => handleCheckboxChange(stage, selectedStages, setSelectedStages)} className="h-4 w-4 accent-yellow-500" />
                        <span className="text-sm text-zinc-300">{stage}</span>
                      </label>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <input name="publishedBooks" value={formData.publishedBooks || ''} onChange={handleChange} placeholder="Livros publicados" className={inputClass} />
                    <input name="certifications" value={formData.certifications || ''} onChange={handleChange} placeholder="Certificações" className={inputClass} />
                    <input name="talks" value={formData.talks || ''} onChange={handleChange} placeholder="Palestras" className={inputClass} />
                    <input name="eventsParticipation" value={formData.eventsParticipation || ''} onChange={handleChange} placeholder="Eventos" className={inputClass} />
                    <input name="teachingInstitutions" value={formData.teachingInstitutions || ''} onChange={handleChange} placeholder="Instituições" className={inputClass} />
                    <input name="mediaAppearances" value={formData.mediaAppearances || ''} onChange={handleChange} placeholder="Mídia" className={inputClass} />
                  </div>

                  <RichTextEditor name="nonNegotiableValues" value={formData.nonNegotiableValues || ''} onChange={handleRichTextChange} rows={4} />
                  <RichTextEditor name="legacy" value={formData.legacy || ''} onChange={handleRichTextChange} rows={4} />
                </div>
              )}

              {activeTab === 'capacidade' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <input name="availableHoursPerMonth" value={formData.availableHoursPerMonth || 0} onChange={handleChange} type="number" placeholder="Horas mensais" className={inputClass} />
                  <input name="simultaneousMentorees" value={formData.simultaneousMentorees || 0} onChange={handleChange} type="number" placeholder="Mentorados simultâneos" className={inputClass} />
                  <input name="idealRevenue" value={formData.idealRevenue || ''} onChange={handleChange} placeholder="Faturamento ideal" className={inputClass} />
                  <input name="timezone" value={formData.timezone || 'GMT-3'} onChange={handleChange} placeholder="Fuso horário" className={inputClass} />
                </div>
              )}

              {activeTab === 'links_canais' && (
                <div className="space-y-6">
                  <RichTextEditor name="mostImportantQuestion" value={formData.mostImportantQuestion || ''} onChange={handleRichTextChange} rows={4} />

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <select name="mentorshipType" value={formData.mentorshipType || 'Gratuita'} onChange={handleChange} className={inputClass}>
                      <option value="Gratuita">Gratuita</option>
                      <option value="Paga">Paga</option>
                    </select>

                    <input name="calendarLink" value={formData.calendarLink || ''} onChange={handleChange} placeholder="Link do calendário" className={inputClass} />
                    <input name="urgentMentorshipLink" value={formData.urgentMentorshipLink || ''} onChange={handleChange} placeholder="Link urgente" className={inputClass} />
                  </div>
                </div>
              )}

              {activeTab === 'termos_lgpd' && (
                <div className="space-y-3">
                  {[
                    ['acceptedTerms', 'Aceito integralmente os Termos de Uso.'],
                    ['acceptedLgpd', 'Autorizo o processamento de dados conforme LGPD.'],
                    ['acceptedImageUse', 'Autorizo o uso da minha imagem corporativa.'],
                    ['acceptedMarketing', 'Aceito receber comunicações promocionais.'],
                  ].map(([name, label]) => (
                    <label key={name} className={boxClass}>
                      <input type="checkbox" name={name} checked={Boolean(formData[name])} onChange={handleChange} className="h-5 w-5 accent-yellow-500" />
                      <span className="text-sm text-zinc-300">{label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="sticky bottom-0 z-20 flex justify-end gap-3 border-t border-zinc-800 bg-[#070707]/95 py-5 backdrop-blur">
            <button 
              type="button" 
              onClick={() => window.history.back()}
              className="h-12 rounded-xl border border-zinc-800 px-6 text-sm font-bold text-zinc-300 hover:bg-zinc-900"
            >
              Voltar
            </button>

            <button
              type="submit"
              disabled={loading || uploading}
              className="h-12 rounded-xl bg-yellow-500 px-8 text-sm font-black text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

// O componente default agora exporta o Form dentro de um Suspense boundary
export default function EditarPerfilMentorPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#070707] text-white">
        <div className="text-sm font-bold tracking-wider text-zinc-500 uppercase animate-pulse">
          Carregando formulário...
        </div>
      </div>
    }>
      <EditarPerfilMentorForm />
    </Suspense>
  );
}