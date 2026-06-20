'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';


type RichTextEditorProps = {
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  rows?: number;
  placeholder?: string;
  className?: string;
};

function RichTextEditor({
  name,
  value,
  onChange,
  rows = 4,
  placeholder = '',
  className = '',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const runCommand = (command: string, commandValue?: string) => {
    editorRef.current?.focus();

    if (command === 'formatBlock') {
      document.execCommand(command, false, commandValue || 'p');
    } else {
      document.execCommand(command, false, commandValue);
    }

    onChange(name, editorRef.current?.innerHTML || '');
  };

  const toolbarButtonClass =
    'flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-semibold text-zinc-300 transition hover:bg-yellow-500/10 hover:text-yellow-400';

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#101010] transition focus-within:border-yellow-500/70 focus-within:ring-4 focus-within:ring-yellow-500/10">
      <div className="flex flex-wrap items-center gap-1 border-b border-zinc-800 bg-[#0b0b0b] px-2 py-2">
        <button type="button" onClick={() => runCommand('bold')} className={toolbarButtonClass}>
          B
        </button>

        <button type="button" onClick={() => runCommand('italic')} className={toolbarButtonClass}>
          <span className="italic">I</span>
        </button>

        <button type="button" onClick={() => runCommand('underline')} className={toolbarButtonClass}>
          <span className="underline">U</span>
        </button>

        <button type="button" onClick={() => runCommand('strikeThrough')} className={toolbarButtonClass}>
          <span className="line-through">S</span>
        </button>

        <span className="mx-1 h-6 w-px bg-zinc-800" />

        <button type="button" onClick={() => runCommand('formatBlock', 'h2')} className={toolbarButtonClass}>
          H2
        </button>

        <button type="button" onClick={() => runCommand('formatBlock', 'blockquote')} className={toolbarButtonClass}>
          ❝
        </button>

        <span className="mx-1 h-6 w-px bg-zinc-800" />

        <button type="button" onClick={() => runCommand('insertUnorderedList')} className={toolbarButtonClass}>
          •≡
        </button>

        <button type="button" onClick={() => runCommand('insertOrderedList')} className={toolbarButtonClass}>
          1≡
        </button>

        <span className="mx-1 h-6 w-px bg-zinc-800" />

        <button type="button" onClick={() => runCommand('justifyLeft')} className={toolbarButtonClass}>
          ⬅
        </button>

        <button type="button" onClick={() => runCommand('justifyCenter')} className={toolbarButtonClass}>
          ☰
        </button>

        <button type="button" onClick={() => runCommand('justifyRight')} className={toolbarButtonClass}>
          ➡
        </button>

        <button type="button" onClick={() => runCommand('justifyFull')} className={toolbarButtonClass}>
          ≡
        </button>

        <span className="mx-1 h-6 w-px bg-zinc-800" />

        <button type="button" onClick={() => runCommand('undo')} className={toolbarButtonClass}>
          ↶
        </button>

        <button type="button" onClick={() => runCommand('redo')} className={toolbarButtonClass}>
          ↷
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={(e) => onChange(name, e.currentTarget.innerHTML)}
        className={`${className} min-h-[120px] px-4 py-3 text-sm leading-6 text-white outline-none empty:before:text-zinc-600 empty:before:content-[attr(data-placeholder)]`}
        style={{ minHeight: `${Math.max(rows * 42, 120)}px` }}
      />
    </div>
  );
}


export default function CadastroMentorPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState<Record<string, any>>({
    name: '',
    email: '',
    password: '',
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
    hasBankruptedCompany: 'Não',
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

  const inputClass =
    'h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const textareaClass =
    'w-full resize-none rounded-xl border border-zinc-800 bg-[#101010] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const labelClass = 'mb-2 block text-sm font-medium text-zinc-400';

  const boxClass =
    'flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-800 bg-[#101010] p-4 transition hover:border-yellow-500/40 hover:bg-yellow-500/[0.03]';

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleRichTextChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    value = value.replace(/[^\d+\-\s()]/g, '');

    if (value.includes('+')) {
      value = '+' + value.replace(/\+/g, '');
    }

    setFormData((prev) => ({
      ...prev,
      whatsapp: value,
    }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao realizar upload da imagem.');
      }

      setFormData((prev) => ({ ...prev, avatar: data.url }));
    } catch (err: any) {
      setError(err.message || 'Erro ao processar imagem.');
    } finally {
      setUploading(false);
    }
  };

  const handleCheckboxChange = (
    item: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const nextStep = () => {
    if (
      step === 1 &&
      (!formData.name || !formData.email || !formData.password || !formData.whatsapp)
    ) {
      setError('Por favor, preencha os campos obrigatórios (*) do Passo 1.');
      return;
    }

    const phoneDigits = String(formData.whatsapp || '').replace(/\D/g, '');

    if (step === 1 && phoneDigits.length < 7) {
      setError('Informe um telefone válido com código do país. Ex: +55 11 99999-9999.');
      return;
    }

    setError(null);
    setStep((p) => p + 1);
  };

  const prevStep = () => {
    setError(null);
    setStep((p) => p - 1);
  };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    if (!formData.acceptedTerms || !formData.acceptedLgpd) {
      setError('Você precisa aceitar os Termos de Uso e as Políticas de privacidade (LGPD).');
      setLoading(false);
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: 'MENTOR',

      avatar: formData.avatar,
      image: formData.avatar,
      avatarUrl: formData.avatar,

      profileData: {
        avatar: formData.avatar,
        image: formData.avatar,
        avatarUrl: formData.avatar,

        professionalName: formData.professionalName,
        whatsapp: formData.whatsapp,
        city: formData.city,
        country: formData.country,
        languages: formData.languages,
        linkedin: formData.linkedin,
        instagram: formData.instagram,
        website: formData.website,
        bio: formData.bio,
        mission: formData.mission,
        videoUrl: formData.videoUrl,
        pitchReason: formData.pitchReason,
        currentRole: formData.currentRole,
        currentCompany: formData.currentCompany,
        experienceTime: formData.experienceTime,
        hasFoundedCompanies: formData.hasFoundedCompanies,
        foundedCompaniesCount: Number(formData.foundedCompaniesCount) || 0,
        hasBankruptedCompany: formData.hasBankruptedCompany,
        hasSoldCompanies: formData.hasSoldCompanies,
        hasRaisedInvestment: formData.hasRaisedInvestment,
        hasLedTeams: formData.hasLedTeams,
        ledPeopleCount: Number(formData.ledPeopleCount) || 0,
        specialties: selectedSpecialties,
        otherSpecialties: formData.otherSpecialties,
        mainResults: formData.mainResults,
        mentorshipYears: Number(formData.mentorshipYears) || 0,
        mentoredPeopleCount: formData.mentoredPeopleCount,
        mentoredCompaniesCount: Number(formData.mentoredCompaniesCount) || 0,
        hasIncubatorHistory: formData.hasIncubatorHistory,
        incubatorsList: formData.incubatorsList,
        mentorshipStyles: selectedStyles,
        workPreference: formData.workPreference,
        idealFrequency: formData.idealFrequency,
        format: formData.format,
        businessStage: selectedStages,
        idealRevenue: formData.idealRevenue,
        availableHoursPerMonth: Number(formData.availableHoursPerMonth) || 0,
        simultaneousMentorees: Number(formData.simultaneousMentorees) || 0,
        timezone: formData.timezone,
        publishedBooks: formData.publishedBooks,
        certifications: formData.certifications,
        talks: formData.talks,
        eventsParticipation: formData.eventsParticipation,
        teachingInstitutions: formData.teachingInstitutions,
        mediaAppearances: formData.mediaAppearances,
        nonNegotiableValues: formData.nonNegotiableValues,
        legacy: formData.legacy,
        mostImportantQuestion: formData.mostImportantQuestion,
        mentorshipType: formData.mentorshipType,
        calendarLink: formData.calendarLink,
        urgentMentorshipLink: formData.urgentMentorshipLink,
        acceptedTerms: formData.acceptedTerms,
        acceptedLgpd: formData.acceptedLgpd,
        acceptedImageUse: formData.acceptedImageUse,
        acceptedMarketing: formData.acceptedMarketing,
        matchScores: { Estratégia: 5, Liderança: 4 },
        successCases: {},
      },
    };

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro interno retornado pela API.');
      }

      setSuccessMessage('Cadastro realizado com sucesso! Redirecionando para o login...');

      setTimeout(() => {
        router.push('/login');
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'Erro ao realizar cadastro.');
    } finally {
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
                Mentor
              </span>
            </div>

            <div className="mt-20">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-yellow-500/80">
                Cadastro
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight">
                Jornada de inscrição completa.
              </h1>

              <p className="mt-5 text-sm leading-6 text-zinc-500">
                Preencha as etapas para criar seu perfil profissional de mentor na plataforma.
              </p>
            </div>
          </div>

          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-zinc-500">Progresso</span>
              <span className="font-semibold text-yellow-400">{step}/11</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-yellow-500 transition-all duration-300"
                style={{ width: `${(step / 11) * 100}%` }}
              />
            </div>
          </div>
        </aside>

        <section className="relative flex min-h-screen items-center justify-center px-5 py-8 sm:px-8 lg:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(234,179,8,0.08),transparent_40%)] lg:hidden" />

          <div className="relative z-10 w-full max-w-5xl">
            <div className="mb-8 flex flex-col gap-5 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-yellow-400">
                  Eu sou o Mentor
                </p>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Cadastro de Mentor
                </h1>

                <p className="mt-3 text-sm text-zinc-500">
                  Complete as informações abaixo para finalizar sua inscrição.
                </p>
              </div>

              <div className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-400">
                Passo {step} de 11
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
                  <h2 className="text-xl font-bold text-yellow-400">1. Informações Pessoais</h2>

                  <div className="flex flex-col items-center gap-5 border-b border-zinc-800/50 pb-6 sm:flex-row">
                    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-800 bg-[#101010]">
                      {formData.avatar ? (
                        <img
                          src={formData.avatar}
                          alt="Preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <svg
                          className="h-10 w-10 text-zinc-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      )}

                      {uploading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-[10px] font-bold tracking-wider text-yellow-400">
                          ENVIANDO...
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                      <label className={`${labelClass} mb-1`}>Foto de Perfil</label>
                      <p className="mb-3 text-xs text-zinc-500">
                        Formatos suportados: JPG, PNG. Máx 5MB.
                      </p>

                      <label
                        className={`flex cursor-pointer items-center justify-center rounded-xl border border-zinc-800 bg-[#101010] px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-yellow-500/40 hover:bg-yellow-500/[0.02] ${
                          uploading ? 'pointer-events-none opacity-50' : ''
                        }`}
                      >
                        <span>{uploading ? 'Enviando...' : 'Selecionar Imagem'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          disabled={uploading}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nome Completo *</label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Nome Profissional</label>
                      <input
                        name="professionalName"
                        value={formData.professionalName}
                        onChange={handleChange}
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>E-mail *</label>
                      <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        type="email"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Senha de Acesso *</label>
                      <input
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        type="password"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>WhatsApp / Telefone *</label>
                      <input
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handlePhoneChange}
                        required
                        placeholder="+55 11 99999-9999 | +1 202 555 0123"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        className={inputClass}
                      />
                      <p className="mt-2 text-xs leading-5 text-zinc-500">
                        Aceita qualquer número global. Use o código do país, exemplo:
                        +55 Brasil, +1 EUA/Canadá, +44 Reino Unido.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>Cidade</label>
                        <input
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          type="text"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>País</label>
                        <input
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          type="text"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>Idiomas</label>
                      <input
                        name="languages"
                        value={formData.languages}
                        onChange={handleChange}
                        placeholder="Português, Inglês"
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>LinkedIn</label>
                      <input
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        placeholder="https://..."
                        type="url"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Instagram</label>
                      <input
                        name="instagram"
                        value={formData.instagram}
                        onChange={handleChange}
                        placeholder="https://..."
                        type="url"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Website</label>
                      <input
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="https://..."
                        type="url"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">2. Apresentação</h2>

                  <div>
                    <label className={labelClass}>Quem é você? Bio</label>
                    <RichTextEditor
                      name="bio"
                      value={formData.bio}
                      onChange={handleRichTextChange}
                      rows={4}
                      className={textareaClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Sua missão como mentor</label>
                    <RichTextEditor
                      name="mission"
                      value={formData.mission}
                      onChange={handleRichTextChange}
                      rows={4}
                      className={textareaClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Link do vídeo de apresentação</label>
                    <input
                      name="videoUrl"
                      value={formData.videoUrl}
                      onChange={handleChange}
                      placeholder="https://youtube.com/..."
                      type="url"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Por que escolher você?</label>
                    <RichTextEditor
                      name="pitchReason"
                      value={formData.pitchReason}
                      onChange={handleRichTextChange}
                      rows={3}
                      className={textareaClass}
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    3. Experiência Profissional
                  </h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Cargo Atual</label>
                      <input
                        name="currentRole"
                        value={formData.currentRole}
                        onChange={handleChange}
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Empresa Atual</label>
                      <input
                        name="currentCompany"
                        value={formData.currentCompany}
                        onChange={handleChange}
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Tempo de Experiência</label>
                      <select
                        name="experienceTime"
                        value={formData.experienceTime}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Selecione...</option>
                        <option value="1-5">1 a 5 anos</option>
                        <option value="5-10">5 a 10 anos</option>
                        <option value="10+">Mais de 10 anos</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Já fundou empresas?</label>
                      <select
                        name="hasFoundedCompanies"
                        value={formData.hasFoundedCompanies}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="Não">Não</option>
                        <option value="Sim">Sim</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Você já faliu alguma empresa?</label>
                      <select
                        name="hasBankruptedCompany"
                        value={formData.hasBankruptedCompany}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="Não">Não</option>
                        <option value="Sim">Sim</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    4. Áreas de Especialidade
                  </h2>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      'Estratégia',
                      'Liderança',
                      'Marketing',
                      'Vendas',
                      'Finanças',
                      'Startups',
                      'Tecnologia',
                      'Inovação',
                    ].map((spec) => (
                      <label key={spec} className={boxClass}>
                        <input
                          type="checkbox"
                          checked={selectedSpecialties.includes(spec)}
                          onChange={() =>
                            handleCheckboxChange(
                              spec,
                              selectedSpecialties,
                              setSelectedSpecialties
                            )
                          }
                          className="h-4 w-4 accent-yellow-500"
                        />
                        <span className="text-sm text-zinc-300">{spec}</span>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label className={labelClass}>Outras especialidades</label>
                    <RichTextEditor
                      name="otherSpecialties"
                      value={formData.otherSpecialties}
                      onChange={handleRichTextChange}
                      rows={3}
                      className={textareaClass}
                    />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">5. Resultados Relevantes</h2>

                  <div>
                    <label className={labelClass}>
                      Cite seus principais resultados macro profissionais
                    </label>
                    <RichTextEditor
                      name="mainResults"
                      value={formData.mainResults}
                      onChange={handleRichTextChange}
                      rows={6}
                      className={textareaClass}
                      placeholder="Ex: Captei X milhões, estruturei equipe de Y pessoas..."
                    />
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    6. Experiência em Mentoria
                  </h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Anos atuando como mentor</label>
                      <input
                        name="mentorshipYears"
                        value={formData.mentorshipYears}
                        onChange={handleChange}
                        type="number"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Pessoas mentoradas</label>
                      <select
                        name="mentoredPeopleCount"
                        value={formData.mentoredPeopleCount}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="0-10">Até 10 pessoas</option>
                        <option value="10-50">10 a 50 pessoas</option>
                        <option value="50+">Mais de 50 pessoas</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    7. Modelo de Mentoria
                  </h2>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {['Estratégico', 'Executivo', 'Técnico', 'Inspirador', 'Analítico'].map(
                      (style) => (
                        <label key={style} className={boxClass}>
                          <input
                            type="checkbox"
                            checked={selectedStyles.includes(style)}
                            onChange={() =>
                              handleCheckboxChange(style, selectedStyles, setSelectedStyles)
                            }
                            className="h-4 w-4 accent-yellow-500"
                          />
                          <span className="text-sm text-zinc-300">{style}</span>
                        </label>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div>
                      <label className={labelClass}>Preferência de trabalho</label>
                      <input
                        name="workPreference"
                        value={formData.workPreference}
                        onChange={handleChange}
                        placeholder="Ex: Individual"
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Frequência ideal</label>
                      <input
                        name="idealFrequency"
                        value={formData.idealFrequency}
                        onChange={handleChange}
                        placeholder="Ex: Quinzenal"
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Formato</label>
                      <input
                        name="format"
                        value={formData.format}
                        onChange={handleChange}
                        placeholder="Ex: Online"
                        type="text"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 8 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    8. Público Alvo e Legado
                  </h2>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {['Ideia', 'MVP', 'Validação', 'Tração', 'Escala'].map((stage) => (
                      <label key={stage} className={boxClass}>
                        <input
                          type="checkbox"
                          checked={selectedStages.includes(stage)}
                          onChange={() =>
                            handleCheckboxChange(stage, selectedStages, setSelectedStages)
                          }
                          className="h-4 w-4 accent-yellow-500"
                        />
                        <span className="text-sm text-zinc-300">{stage}</span>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label className={labelClass}>Valores inegociáveis</label>
                    <RichTextEditor
                      name="nonNegotiableValues"
                      value={formData.nonNegotiableValues}
                      onChange={handleRichTextChange}
                      rows={3}
                      className={textareaClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Legado que deseja deixar</label>
                    <RichTextEditor
                      name="legacy"
                      value={formData.legacy}
                      onChange={handleRichTextChange}
                      rows={3}
                      className={textareaClass}
                    />
                  </div>
                </div>
              )}

              {step === 9 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    9. Disponibilidade e Alinhamento
                  </h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div>
                      <label className={labelClass}>Horas mensais livres</label>
                      <input
                        name="availableHoursPerMonth"
                        value={formData.availableHoursPerMonth}
                        onChange={handleChange}
                        type="number"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Mentorados Simultâneos</label>
                      <input
                        name="simultaneousMentorees"
                        value={formData.simultaneousMentorees}
                        onChange={handleChange}
                        type="number"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Faturamento Ideal</label>
                      <input
                        name="idealRevenue"
                        value={formData.idealRevenue}
                        onChange={handleChange}
                        placeholder="Ex: Acima de 100k"
                        type="text"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 10 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    10. Canais de Atendimento e Tipo
                  </h2>

                  <div>
                    <label className={labelClass}>
                      Qual a pergunta mais importante que você faz ao seu mentorado?
                    </label>
                    <RichTextEditor
                      name="mostImportantQuestion"
                      value={formData.mostImportantQuestion}
                      onChange={handleRichTextChange}
                      rows={3}
                      className={textareaClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div>
                      <label className={labelClass}>Tipo de Mentoria</label>
                      <select
                        name="mentorshipType"
                        value={formData.mentorshipType}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="Gratuita">Gratuita</option>
                        <option value="Paga">Paga</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Link do Calendário</label>
                      <input
                        name="calendarLink"
                        value={formData.calendarLink}
                        onChange={handleChange}
                        placeholder="https://calendly.com/..."
                        type="text"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Link de Mentoria Urgente</label>
                      <input
                        name="urgentMentorshipLink"
                        value={formData.urgentMentorshipLink}
                        onChange={handleChange}
                        placeholder="https://..."
                        type="text"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 11 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-yellow-400">
                    11. Termos de Aceite e LGPD
                  </h2>

                  <p className="text-sm text-zinc-500">
                    Para concluir sua jornada de Mentor, confirme as autorizações abaixo:
                  </p>

                  <div className="space-y-3">
                    <label className={boxClass}>
                      <input
                        type="checkbox"
                        name="acceptedTerms"
                        checked={formData.acceptedTerms}
                        onChange={handleChange}
                        className="h-5 w-5 accent-yellow-500"
                      />
                      <span className="text-sm text-zinc-300">
                        Aceito integralmente os <strong>Termos de Uso</strong> da plataforma
                        HubSite. *
                      </span>
                    </label>

                    <label className={boxClass}>
                      <input
                        type="checkbox"
                        name="acceptedLgpd"
                        checked={formData.acceptedLgpd}
                        onChange={handleChange}
                        className="h-5 w-5 accent-yellow-500"
                      />
                      <span className="text-sm text-zinc-300">
                        Autorizo o processamento de dados em conformidade com as diretrizes da{' '}
                        <strong>LGPD</strong>. *
                      </span>
                    </label>

                    <label className={boxClass}>
                      <input
                        type="checkbox"
                        name="acceptedImageUse"
                        checked={formData.acceptedImageUse}
                        onChange={handleChange}
                        className="h-5 w-5 accent-yellow-500"
                      />
                      <span className="text-sm text-zinc-300">
                        Cedo o direito de uso de imagem corporativa e de perfil para divulgação
                        interna.
                      </span>
                    </label>

                    <label className={boxClass}>
                      <input
                        type="checkbox"
                        name="acceptedMarketing"
                        checked={formData.acceptedMarketing}
                        onChange={handleChange}
                        className="h-5 w-5 accent-yellow-500"
                      />
                      <span className="text-sm text-zinc-300">
                        Aceito receber comunicações promocionais e atualizações via WhatsApp/E-mail.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-zinc-800 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={loading || uploading}
                    className="h-12 rounded-xl border border-zinc-800 px-6 text-sm font-semibold text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Voltar
                  </button>
                ) : (
                  <div />
                )}

                {step < 11 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={uploading}
                    className="h-12 rounded-xl bg-yellow-500 px-7 text-sm font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {uploading ? 'Aguarde Upload...' : 'Avançar'}
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading || uploading}
                    className="h-12 rounded-xl bg-yellow-500 px-7 text-sm font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? 'Salvando no banco...' : 'Finalizar Cadastro de Mentor'}
                  </button>
                )}-
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}