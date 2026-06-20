import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminDashboardPage() {
  // Busca os dados diretamente do banco garantindo a condicional correta
  const mentorados = await prisma.user.findMany({
    where: {
      mentoradoProfile: { isNot: null }
    },
    include: { 
      mentoradoProfile: true 
    },
  });

  return (
    <div className="min-h-screen bg-[#070707] p-8 text-white">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-yellow-500 font-bold">Painel Administrativo</p>
          <h1 className="text-4xl font-extrabold tracking-tight mt-1">Empreendedores</h1>
          <p className="text-zinc-400 text-sm mt-1">Gerencie, visualize e analise todas as startups e fundadores cadastrados na plataforma.</p>
        </div>
        
        <div className="flex gap-4">
          <Link href="/admin-dashboard/mentores" className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium hover:bg-zinc-800 transition-all">
            Ver Mentores
          </Link>
          <Link href="/admin-dashboard/mentorados" className="rounded-xl bg-yellow-500 px-4 py-2 text-sm font-bold text-black hover:bg-yellow-400 transition-all">
            Ver Mentorados (Tabela)
          </Link>
        </div>
      </div>

      {/* Grid de Startups cadastradas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentorados.map((m) => {
          // Fazemos um cast rápido para 'any' para evitar travas estritas caso as chaves mudem
          const profile = (m.mentoradoProfile as any) || {};

          // Mapeamento seguro dos campos com fallback caso venham nulos
          const setorEmpresa = profile.industry || profile.setor || 'Geral';
          const estagioEmpresa = profile.stage || profile.estagio || 'Ideação';
          const nomeDaEmpresa = profile.companyName || profile.company || 'Sem Empresa';
          const biografia = profile.bio || profile.biografia || 'Nenhuma biografia informada.';
          const localidade = profile.city || profile.cidade || 'Não informada';

          return (
            <div key={m.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl backdrop-blur-sm flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <span className="rounded-lg bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    {setorEmpresa}
                  </span>
                  <span className="rounded-lg bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-1 text-xs font-bold text-yellow-500 uppercase">
                    {estagioEmpresa}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1 truncate">{nomeDaEmpresa}</h3>
                <p className="text-sm text-zinc-500 mb-4">por {m.name || 'Usuário'}</p>
                <p className="text-sm text-zinc-400 line-clamp-3 mb-6">{biografia}</p>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-800/60 pt-4 text-xs text-zinc-500">
                <span>{localidade}</span>
                <Link href={`/mentorados/editar?id=${m.id}`} className="text-yellow-500 font-medium hover:underline">
                  Ver Perfil Completo ↗
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}