import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminMentoresPage() {
  const mentores = await prisma.user.findMany({
    where: {
      mentorProfile: { isNot: null },
    },
    include: {
      mentorProfile: true,
    },
    orderBy: {
      name: 'asc',
    },
  });

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(234,179,8,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(113,63,18,0.16),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <header className="mb-8 flex flex-col gap-5 rounded-3xl border border-zinc-800/80 bg-zinc-950/70 p-6 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-yellow-400">
              Gerenciamento
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Mentores Cadastrados
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Gerencie todos os mentores cadastrados na plataforma.
            </p>
          </div>

          <Link
            href="/admin-dashboard"
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 px-5 text-sm font-semibold text-zinc-200 transition hover:border-yellow-500/40 hover:bg-zinc-800 hover:text-white"
          >
            ← Voltar para Dashboard
          </Link>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl">
            <p className="text-sm text-zinc-500">Total de mentores</p>
            <h2 className="mt-2 text-3xl font-black text-white">
              {mentores.length}
            </h2>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl">
            <p className="text-sm text-zinc-500">Mentores ativos</p>
            <h2 className="mt-2 text-3xl font-black text-yellow-400">
              {mentores.length}
            </h2>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl">
            <p className="text-sm text-zinc-500">Área administrativa</p>
            <h2 className="mt-2 text-lg font-bold text-white">
              Rede de Mentoria
            </h2>
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/80 shadow-2xl backdrop-blur-xl">
          <div className="border-b border-zinc-800 px-6 py-5">
            <h3 className="text-lg font-bold text-white">
              Lista de mentores
            </h3>

            <p className="mt-1 text-sm text-zinc-500">
              Profissionais disponíveis na plataforma.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/80 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  <th className="px-6 py-4 font-bold">Mentor</th>
                  <th className="px-6 py-4 font-bold">E-mail</th>
                  <th className="px-6 py-4 font-bold">Especialidade</th>
                  <th className="px-6 py-4 text-right font-bold">Ações</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-800/70">
                {mentores.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="mx-auto max-w-md rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/40 p-8">
                        <p className="text-lg font-bold text-white">
                          Nenhum mentor encontrado
                        </p>

                        <p className="mt-2 text-sm text-zinc-500">
                          Ainda não existem mentores cadastrados no sistema.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  mentores.map((mentor) => {
                    const profile = mentor.mentorProfile as any;

                    const especialidade =
                      profile?.specialties?.[0] ||
                      profile?.industry ||
                      profile?.nicho ||
                      'Mentoria Geral';

                    const initials = mentor.name
                      ? mentor.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')
                          .toUpperCase()
                      : 'MT';

                    return (
                      <tr
                        key={mentor.id}
                        className="group transition hover:bg-yellow-500/[0.03]"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10 font-black text-yellow-400">
                              {initials}
                            </div>

                            <div>
                              <p className="font-bold text-white">
                                {mentor.name || 'Sem nome'}
                              </p>

                              <p className="mt-0.5 text-xs text-zinc-500">
                                ID: {mentor.id.slice(0, 8)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-zinc-300">
                          {mentor.email}
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                            {especialidade}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-right">
                          <Link
                            href={`/cadastro/mentor/perfil?id=${mentor.id}`}
                            className="inline-flex h-9 items-center justify-center rounded-xl bg-yellow-500 px-4 text-xs font-black text-black shadow-lg shadow-yellow-500/10 transition hover:bg-yellow-400 hover:shadow-yellow-500/20"
                          >
                            Editar perfil
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}