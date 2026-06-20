import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminMentoradosPage() {
  const mentorados = await prisma.user.findMany({
    where: {
      mentoradoProfile: { isNot: null },
    },
    include: {
      mentoradoProfile: true,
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
              Mentorados / Startups
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Visualize, organize e edite os perfis cadastrados na plataforma.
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
            <p className="text-sm text-zinc-500">Total de mentorados</p>
            <h2 className="mt-2 text-3xl font-black text-white">{mentorados.length}</h2>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl">
            <p className="text-sm text-zinc-500">Perfis ativos</p>
            <h2 className="mt-2 text-3xl font-black text-yellow-400">{mentorados.length}</h2>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl">
            <p className="text-sm text-zinc-500">Área administrativa</p>
            <h2 className="mt-2 text-lg font-bold text-white">Startups cadastradas</h2>
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/80 shadow-2xl backdrop-blur-xl">
          <div className="border-b border-zinc-800 px-6 py-5">
            <h3 className="text-lg font-bold text-white">Lista de mentorados</h3>
            <p className="mt-1 text-sm text-zinc-500">
              Dados principais dos empreendedores cadastrados.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/80 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  <th className="px-6 py-4 font-bold">Empreendedor</th>
                  <th className="px-6 py-4 font-bold">E-mail</th>
                  <th className="px-6 py-4 font-bold">Empresa / Startup</th>
                  <th className="px-6 py-4 text-right font-bold">Ações</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-800/70">
                {mentorados.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="mx-auto max-w-md rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/40 p-8">
                        <p className="text-lg font-bold text-white">
                          Nenhum mentorado encontrado
                        </p>
                        <p className="mt-2 text-sm text-zinc-500">
                          Ainda não existe nenhum perfil de mentorado cadastrado no banco.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  mentorados.map((mentorado) => {
                    const profile = mentorado.mentoradoProfile as any;

                    const companyName =
                      profile?.companyName ||
                      profile?.company ||
                      'Não informada';

                    const initials = mentorado.name
                      ? mentorado.name
                          .split(' ')
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join('')
                          .toUpperCase()
                      : 'MN';

                    return (
                      <tr
                        key={mentorado.id}
                        className="group transition hover:bg-yellow-500/[0.03]"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-sm font-black text-yellow-400">
                              {initials}
                            </div>

                            <div>
                              <p className="font-bold text-white">
                                {mentorado.name || 'Sem nome informado'}
                              </p>
                              <p className="mt-0.5 text-xs text-zinc-500">
                                ID: {mentorado.id.slice(0, 8)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <span className="text-zinc-300">{mentorado.email}</span>
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-300">
                            {companyName}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-right">
                          <Link
                            href={`/mentorados/editar?id=${mentorado.id}`}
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