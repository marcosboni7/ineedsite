import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface PageProps {
  searchParams: Promise<{ id?: string }>;
}

export default async function EditarMentorPage({ searchParams }: PageProps) {
  const { id } = await searchParams;

  if (!id) {
    return notFound();
  }

  // Busca o mentor no banco de dados trazendo o perfil acoplado
  const mentor = await prisma.user.findUnique({
    where: { id },
    include: { mentorProfile: true },
  });

  if (!mentor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#070707] text-white p-4">
        <div className="text-center rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 max-w-md shadow-2xl">
          <h2 className="text-xl font-black text-red-400">Mentor não localizado</h2>
          <p className="text-zinc-400 text-sm mt-2">O identificador fornecido não corresponde a nenhum utilizador ativo no sistema.</p>
          <Link href="/admin-dashboard/mentores" className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-yellow-500 px-4 text-xs font-bold text-black hover:bg-yellow-400 transition-all">
            Voltar para a Lista
          </Link>
        </div>
      </div>
    );
  }

  const profile = (mentor.mentorProfile as any) || {};

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Efeito de luz de fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(234,179,8,0.08),transparent_40%)] pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-6 py-12">
        {/* Cabeçalho */}
        <header className="mb-8 flex items-center justify-between border-b border-zinc-800 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-yellow-500">Painel Administrativo</p>
            <h1 className="text-2xl font-black mt-1">Editar Perfil do Mentor</h1>
            <p className="text-sm text-zinc-400 mt-0.5">A alterar os dados de: <span className="text-white font-medium">{mentor.name || mentor.email}</span></p>
          </div>
          <Link
            href="/admin-dashboard/mentores"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 transition-all"
          >
            ← Cancelar
          </Link>
        </header>

        {/* Formulário de Edição */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-8 shadow-2xl backdrop-blur-xl">
          <form className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Nome Completo</label>
                <input
                  type="text"
                  defaultValue={mentor.name || ''}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm text-white focus:border-yellow-500 focus:outline-none transition-all"
                  placeholder="Nome do profissional"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">E-mail de Contacto</label>
                <input
                  type="email"
                  defaultValue={mentor.email || ''}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm text-white focus:border-yellow-500 focus:outline-none transition-all"
                  placeholder="exemplo@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Especialidade / Indústria</label>
              <input
                type="text"
                defaultValue={profile.specialties?.[0] || profile.industry || profile.nicho || ''}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm text-white focus:border-yellow-500 focus:outline-none transition-all"
                placeholder="Ex: Tecnologia, Marketing, Vendas"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Biografia / Resumo Profissional</label>
              <textarea
                rows={4}
                defaultValue={profile.bio || profile.biografia || ''}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm text-white focus:border-yellow-500 focus:outline-none transition-all resize-none"
                placeholder="Breve descrição sobre a experiência do mentor..."
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-zinc-800/60">
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-yellow-500 px-6 text-sm font-black text-black shadow-lg shadow-yellow-500/10 transition hover:bg-yellow-400"
              >
                Guardar Alterações
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}