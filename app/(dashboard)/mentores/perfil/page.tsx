'use client';

import { useState, useEffect } from 'react';

export default function EditarPerfilMentorPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // ID do usuário logado fictício (Substitua pela sua lógica de Session/Auth em produção)
  const userId = '1'; 

  const [formData, setFormData] = useState({
    professionalName: '',
    whatsapp: '',
    city: '',
    country: '',
    bio: '',
    currentRole: '',
    currentCompany: '',
    linkedin: '',
    calendarLink: '',
  });

  // Busca os dados atuais do mentor para preencher o formulário ao carregar a página
  useEffect(() => {
    async function carregarDadosPerfil() {
      try {
        const response = await fetch('/api/mentores');
        if (response.ok) {
          const mentores = await response.json();
          // Procura o perfil do usuário logado na listagem
          const meuPerfil = mentores.find((m: any) => m.id === userId);
          
          if (meuPerfil?.profileData) {
            setFormData({
              professionalName: meuPerfil.profileData.professionalName || '',
              whatsapp: meuPerfil.profileData.whatsapp || '',
              city: meuPerfil.profileData.city || '',
              country: meuPerfil.profileData.country || '',
              bio: meuPerfil.profileData.bio || '',
              currentRole: meuPerfil.profileData.currentRole || '',
              currentCompany: meuPerfil.profileData.currentCompany || '',
              linkedin: meuPerfil.profileData.linkedin || '',
              calendarLink: meuPerfil.profileData.calendarLink || '',
            });
          }
        }
      } catch (err) {
        console.error('Erro ao buscar dados do perfil:', err);
      } finally {
        setFetching(false);
      }
    }
    carregarDadosPerfil();
  }, [userId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/mentores', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId, // Identificador obrigatório do perfil
          profileData: formData,
        }),
      });

      if (!response.ok) {
        throw new Error('Não foi possível atualizar o perfil.');
      }

      setMessage({ type: 'success', text: 'Perfil atualizado com sucesso!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Erro ao salvar alterações.' });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'h-12 w-full rounded-xl border border-zinc-800 bg-[#101010] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10';

  const labelClass = 'mb-2 block text-sm font-medium text-zinc-400';

  if (fetching) {
    return (
      <div className="flex h-[50vh] items-center justify-center text-sm text-zinc-500">
        Carregando dados do seu perfil...
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white">Editar Perfil</h1>
        <p className="text-sm text-zinc-500 mt-1">Mantenha suas informações profissionais e links de atendimento atualizados.</p>
      </div>

      {message && (
        <div className={`mb-6 rounded-xl border p-4 text-sm font-medium ${
          message.type === 'success' 
            ? 'border-green-500/20 bg-green-500/10 text-green-400' 
            : 'border-red-500/20 bg-red-500/10 text-red-400'
        }`}>
          {message.type === 'success' ? '✅' : '⚠️'} {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-zinc-800/80 bg-[#090909] p-6 md:p-8">
        
        {/* Seção 1: Dados Profissionais */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-yellow-500/90 mb-4">1. Informações de Exibição</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Nome Profissional</label>
              <input name="professionalName" value={formData.professionalName} onChange={handleChange} type="text" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>WhatsApp de Contato</label>
              <input name="whatsapp" value={formData.whatsapp} onChange={handleChange} type="text" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Cargo Atual</label>
              <input name="currentRole" value={formData.currentRole} onChange={handleChange} type="text" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Empresa Atual</label>
              <input name="currentCompany" value={formData.currentCompany} onChange={handleChange} type="text" className={inputClass} />
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800/60 my-6" />

        {/* Seção 2: Localização e Links */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-yellow-500/90 mb-4">2. Localização e Conexões</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Cidade</label>
              <input name="city" value={formData.city} onChange={handleChange} type="text" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>País</label>
              <input name="country" value={formData.country} onChange={handleChange} type="text" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Perfil do LinkedIn</label>
              <input name="linkedin" value={formData.linkedin} onChange={handleChange} type="url" className={inputClass} placeholder="https://linkedin.com/in/..." />
            </div>
            <div>
              <label className={labelClass}>Link do Calendário (Calendly/Agenda)</label>
              <input name="calendarLink" value={formData.calendarLink} onChange={handleChange} type="url" className={inputClass} placeholder="https://calendly.com/..." />
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800/60 my-6" />

        {/* Seção 3: Biografia */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-yellow-500/90 mb-4">3. Sobre Você</h2>
          <div>
            <label className={labelClass}>Sua Bio Profissional</label>
            <textarea 
              name="bio" 
              value={formData.bio} 
              onChange={handleChange} 
              rows={4} 
              className="w-full resize-none rounded-xl border border-zinc-800 bg-[#101010] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10" 
            />
          </div>
        </div>

        {/* Botão de Envio */}
        <div className="flex justify-end pt-4 border-t border-zinc-800/60">
          <button
            type="submit"
            disabled={loading}
            className="h-12 rounded-xl bg-yellow-500 px-8 text-sm font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </div>
      </form>
    </div>
  );
}