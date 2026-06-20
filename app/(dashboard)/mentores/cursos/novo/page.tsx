'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

type TipoConteudo = 'youtube' | 'pdf' | 'link' | 'vimeo' | 'doc';

interface Aula {
  id: string;
  titulo: string;
  descricao: string;
  tipoConteudo: TipoConteudo;
  conteudoUrl: string;
  duracao: string;
  gratuita: boolean;
}

interface Modulo {
  id: string;
  nome: string;
  descricao: string;
  aulas: Aula[];
}

const tiposConteudo: Record<TipoConteudo, { label: string; icon: string }> = {
  youtube: { label: 'YouTube', icon: '▶️' },
  vimeo: { label: 'Vimeo', icon: '🎬' },
  pdf: { label: 'PDF', icon: '📄' },
  doc: { label: 'Documento', icon: '📝' },
  link: { label: 'Link', icon: '🔗' },
};

export default function NovoCursoPage() {
  const [cursoTitulo, setCursoTitulo] = useState('');
  const [cursoDescricao, setCursoDescricao] = useState('');
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [loading, setLoading] = useState(false);

  const [nomeModulo, setNomeModulo] = useState('');
  const [descricaoModulo, setDescricaoModulo] = useState('');

  const [moduloEditando, setModuloEditando] = useState<string | null>(null);
  const [tituloAula, setTituloAula] = useState('');
  const [descricaoAula, setDescricaoAula] = useState('');
  const [tipoAula, setTipoAula] = useState<TipoConteudo>('youtube');
  const [urlAula, setUrlAula] = useState('');
  const [duracaoAula, setDuracaoAula] = useState('');
  const [aulaGratuita, setAulaGratuita] = useState(false);

  const totalAulas = useMemo(
    () => modulos.reduce((acc, modulo) => acc + modulo.aulas.length, 0),
    [modulos]
  );

  function limparCamposAula() {
    setTituloAula('');
    setDescricaoAula('');
    setTipoAula('youtube');
    setUrlAula('');
    setDuracaoAula('');
    setAulaGratuita(false);
    setModuloEditando(null);
  }

  function adicionarModulo(e: React.FormEvent) {
    e.preventDefault();

    if (!nomeModulo.trim()) return;

    const novoModulo: Modulo = {
      id: crypto.randomUUID(),
      nome: nomeModulo.trim(),
      descricao: descricaoModulo.trim(),
      aulas: [],
    };

    setModulos((prev) => [...prev, novoModulo]);
    setNomeModulo('');
    setDescricaoModulo('');
  }

  function removerModulo(id: string) {
    setModulos((prev) => prev.filter((modulo) => modulo.id !== id));

    if (moduloEditando === id) {
      limparCamposAula();
    }
  }

  function adicionarAula(e: React.FormEvent) {
    e.preventDefault();

    if (!moduloEditando || !tituloAula.trim()) return;

    const novaAula: Aula = {
      id: crypto.randomUUID(),
      titulo: tituloAula.trim(),
      descricao: descricaoAula.trim(),
      tipoConteudo: tipoAula,
      conteudoUrl: urlAula.trim(),
      duracao: duracaoAula.trim(),
      gratuita: aulaGratuita,
    };

    setModulos((prev) =>
      prev.map((modulo) =>
        modulo.id === moduloEditando
          ? { ...modulo, aulas: [...modulo.aulas, novaAula] }
          : modulo
      )
    );

    limparCamposAula();
  }

  function removerAula(moduloId: string, aulaId: string) {
    setModulos((prev) =>
      prev.map((modulo) =>
        modulo.id === moduloId
          ? {
              ...modulo,
              aulas: modulo.aulas.filter((aula) => aula.id !== aulaId),
            }
          : modulo
      )
    );
  }

  async function salvarCurso() {
    if (!cursoTitulo.trim()) {
      alert('Coloque o título do curso.');
      return;
    }

    try {
      setLoading(true);

      const payload = {
        titulo: cursoTitulo,
        descricao: cursoDescricao,
        modulos,
      };

      const response = await fetch('/api/cursos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao salvar a grade do curso.');
      }

      alert('Curso e grade curricular salvos com sucesso!');
      
      // Limpa os campos da tela se quiser resetar o formulário após o sucesso:
      setCursoTitulo('');
      setCursoDescricao('');
      setModulos([]);
    } catch (error: any) {
      console.error('Erro ao enviar para o back-end:', error);
      alert(`Falha ao salvar: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#070707]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-4">
            <Link
              href="/mentores"
              className="rounded-xl border border-zinc-800 px-4 py-2 text-xs text-zinc-400 hover:text-white"
            >
              ← Voltar
            </Link>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-500">
                Criador de curso
              </p>
              <h1 className="text-lg font-black">Montar grade curricular</h1>
            </div>
          </div>

          <button
            onClick={salvarCurso}
            disabled={loading}
            className="rounded-xl bg-yellow-500 px-6 py-3 text-xs font-black text-black hover:bg-yellow-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Salvando...' : 'Salvar curso'}
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[420px_1fr]">
        <aside className="space-y-6">
          <div className="rounded-3xl border border-zinc-900 bg-[#0d0d0f] p-6">
            <h2 className="mb-5 text-sm font-black uppercase tracking-wider">
              Informações do curso
            </h2>

            <div className="space-y-4">
              <input
                value={cursoTitulo}
                onChange={(e) => setCursoTitulo(e.target.value)}
                placeholder="Título do curso"
                disabled={loading}
                className="h-12 w-full rounded-xl border border-zinc-800 bg-black px-4 text-sm outline-none focus:border-yellow-500 disabled:opacity-50"
              />

              <textarea
                value={cursoDescricao}
                onChange={(e) => setCursoDescricao(e.target.value)}
                placeholder="Descrição do curso"
                rows={5}
                disabled={loading}
                className="w-full resize-none rounded-xl border border-zinc-800 bg-black p-4 text-sm outline-none focus:border-yellow-500 disabled:opacity-50"
              />
            </div>
          </div>

          <form
            onSubmit={adicionarModulo}
            className="rounded-3xl border border-zinc-900 bg-[#0d0d0f] p-6"
          >
            <h2 className="mb-5 text-sm font-black uppercase tracking-wider">
              Adicionar módulo
            </h2>

            <div className="space-y-4">
              <input
                value={nomeModulo}
                onChange={(e) => setNomeModulo(e.target.value)}
                placeholder="Nome do módulo"
                disabled={loading}
                className="h-12 w-full rounded-xl border border-zinc-800 bg-black px-4 text-sm outline-none focus:border-yellow-500 disabled:opacity-50"
              />

              <textarea
                value={descricaoModulo}
                onChange={(e) => setDescricaoModulo(e.target.value)}
                placeholder="Descrição rápida do módulo"
                rows={3}
                disabled={loading}
                className="w-full resize-none rounded-xl border border-zinc-800 bg-black p-4 text-sm outline-none focus:border-yellow-500 disabled:opacity-50"
              />

              <button 
                disabled={loading}
                className="h-12 w-full rounded-xl bg-yellow-500 text-sm font-black text-black hover:bg-yellow-400 transition disabled:opacity-50"
              >
                + Criar módulo
              </button>
            </div>
          </form>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-zinc-900 bg-[#0d0d0f] p-5">
              <p className="text-[11px] text-zinc-500">Módulos</p>
              <strong className="text-3xl">{modulos.length}</strong>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-[#0d0d0f] p-5">
              <p className="text-[11px] text-zinc-500">Aulas</p>
              <strong className="text-3xl">{totalAulas}</strong>
            </div>
          </div>
        </aside>

        <section className="rounded-3xl border border-zinc-900 bg-[#0d0d0f] p-6">
          <div className="mb-6 flex items-center justify-between border-b border-zinc-900 pb-5">
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider">
                Estrutura do curso
              </h2>
              <p className="text-xs text-zinc-500">
                Adicione aulas dentro de cada módulo.
              </p>
            </div>
          </div>

          {modulos.length === 0 ? (
            <div className="flex min-h-[420px] items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-black/40 text-center">
              <div>
                <p className="text-sm font-bold text-zinc-300">
                  Nenhum módulo criado ainda
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Comece criando o primeiro módulo do curso.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {modulos.map((modulo, index) => (
                <div
                  key={modulo.id}
                  className="overflow-hidden rounded-2xl border border-zinc-800 bg-black"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-zinc-900 bg-[#111113] p-5">
                    <div>
                      <span className="mb-2 inline-flex rounded-full bg-yellow-500/10 px-3 py-1 text-[10px] font-black uppercase text-yellow-500">
                        Módulo {index + 1}
                      </span>

                      <h3 className="text-base font-black">{modulo.nome}</h3>

                      {modulo.descricao && (
                        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-500">
                          {modulo.descricao}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setModuloEditando(modulo.id)}
                        disabled={loading}
                        className="rounded-xl border border-yellow-500/30 px-4 py-2 text-xs font-bold text-yellow-500 hover:bg-yellow-500/10 disabled:opacity-40"
                      >
                        + Aula
                      </button>

                      <button
                        onClick={() => removerModulo(modulo.id)}
                        disabled={loading}
                        className="rounded-xl border border-red-500/20 px-4 py-2 text-xs font-bold text-red-400 hover:bg-red-500/10 disabled:opacity-40"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 p-5">
                    {modulo.aulas.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-zinc-800 p-5 text-center text-xs text-zinc-600">
                        Nenhuma aula adicionada neste módulo.
                      </p>
                    ) : (
                      modulo.aulas.map((aula, aulaIndex) => (
                        <div
                          key={aula.id}
                          className="flex items-center justify-between gap-4 rounded-xl border border-zinc-900 bg-[#0d0d0f] p-4"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-zinc-500">
                                Aula {aulaIndex + 1}
                              </span>

                              <span className="rounded-full bg-zinc-800 px-2 py-1 text-[10px]">
                                {tiposConteudo[aula.tipoConteudo].icon}{' '}
                                {tiposConteudo[aula.tipoConteudo].label}
                              </span>

                              {aula.gratuita && (
                                <span className="rounded-full bg-green-500/10 px-2 py-1 text-[10px] text-green-400">
                                  gratuita
                                </span>
                              )}
                            </div>

                            <h4 className="mt-2 truncate text-sm font-bold">
                              {aula.titulo}
                            </h4>

                            {aula.descricao && (
                              <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                                {aula.descricao}
                              </p>
                            )}

                            {aula.conteudoUrl && (
                              <p className="mt-2 truncate text-[11px] text-zinc-600">
                                {aula.conteudoUrl}
                              </p>
                            )}
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            {aula.duracao && (
                              <span className="text-xs text-zinc-500">
                                {aula.duracao}
                              </span>
                            )}

                            <button
                              onClick={() => removerAula(modulo.id, aula.id)}
                              disabled={loading}
                              className="text-xs text-red-400 hover:text-red-300 disabled:opacity-40"
                            >
                              Remover
                            </button>
                          </div>
                        </div>
                      ))
                    )}

                    {moduloEditando === modulo.id && (
                      <form
                        onSubmit={adicionarAula}
                        className="mt-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.03] p-5"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h4 className="text-xs font-black uppercase tracking-wider text-yellow-500">
                            Nova aula
                          </h4>

                          <button
                            type="button"
                            onClick={limparCamposAula}
                            className="text-xs text-zinc-500 hover:text-white"
                          >
                            Fechar
                          </button>
                        </div>

                        <div className="grid gap-3 md:grid-cols-2">
                          <input
                            value={tituloAula}
                            onChange={(e) => setTituloAula(e.target.value)}
                            placeholder="Título da aula"
                            className="h-11 rounded-xl border border-zinc-800 bg-black px-4 text-sm outline-none focus:border-yellow-500"
                          />

                          <select
                            value={tipoAula}
                            onChange={(e) =>
                              setTipoAula(e.target.value as TipoConteudo)
                            }
                            className="h-11 rounded-xl border border-zinc-800 bg-black px-4 text-sm outline-none focus:border-yellow-500"
                          >
                            <option value="youtube">YouTube</option>
                            <option value="vimeo">Vimeo</option>
                            <option value="pdf">PDF</option>
                            <option value="doc">Documento</option>
                            <option value="link">Link externo</option>
                          </select>

                          <input
                            value={urlAula}
                            onChange={(e) => setUrlAula(e.target.value)}
                            placeholder="Link do vídeo, PDF ou material"
                            className="h-11 rounded-xl border border-zinc-800 bg-black px-4 text-sm outline-none focus:border-yellow-500 md:col-span-2"
                          />

                         <input
  value={duracaoAula}
  onChange={(e) => setDuracaoAula(e.target.value)} // Corrigido aqui
  placeholder="Duração. Ex: 12min"
  className="h-11 rounded-xl border border-zinc-800 bg-black px-4 text-sm outline-none focus:border-yellow-500"
/>

                          <label className="flex h-11 items-center gap-3 rounded-xl border border-zinc-800 bg-black px-4 text-sm text-zinc-400">
                            <input
                              type="checkbox"
                              checked={aulaGratuita}
                              onChange={(e) =>
                                setAulaGratuita(e.target.checked)
                              }
                              className="accent-yellow-500"
                            />
                            Aula gratuita
                          </label>

                          <textarea
                            value={descricaoAula}
                            onChange={(e) => setDescricaoAula(e.target.value)}
                            placeholder="Descrição da aula"
                            rows={3}
                            className="resize-none rounded-xl border border-zinc-800 bg-black p-4 text-sm outline-none focus:border-yellow-500 md:col-span-2"
                          />
                        </div>

                        <button className="mt-4 h-11 w-full rounded-xl bg-yellow-500 text-sm font-black text-black hover:bg-yellow-400 transition">
                          Adicionar aula ao módulo
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}