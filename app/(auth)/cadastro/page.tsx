'use client';

import Link from 'next/link';

export default function EscolhaCadastroPage() {
  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <div className="grid min-h-screen lg:grid-cols-[420px_1fr]">
        {/* SIDEBAR */}
        <aside className="relative hidden overflow-hidden border-r border-yellow-500/10 bg-[#090909] p-10 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(234,179,8,0.15),transparent_35%)]" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-500/25 bg-yellow-500/10">
                <span className="font-black text-yellow-400">H</span>
              </div>

              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">
                HubSite
              </span>
            </div>

            <div className="mt-24">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-yellow-500/80">
                Cadastro
              </p>

              <h1 className="text-5xl font-bold leading-tight">
                Escolha sua jornada.
              </h1>

              <p className="mt-6 max-w-sm text-zinc-500">
                Selecione o perfil que melhor representa você para continuar seu cadastro.
              </p>
            </div>
          </div>

          <div className="relative z-10">
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
              <p className="text-sm text-zinc-400">
                Mentores compartilham experiência.
                <br />
                Empreendedores encontram direção.
              </p>
            </div>
          </div>
        </aside>

        {/* CONTEÚDO */}
        <section className="flex items-center justify-center px-6 py-12 lg:px-16">
          <div className="w-full max-w-6xl">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">
                Começar
              </p>

              <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
                Como deseja se cadastrar?
              </h2>

              <p className="mt-4 text-zinc-500">
                Escolha uma das opções abaixo para continuar.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* MENTOR */}
              <Link
                href="/cadastro/mentor"
                className="group relative overflow-hidden rounded-3xl border border-yellow-500/15 bg-[#101010] p-8 transition-all duration-300 hover:border-yellow-500/50 hover:bg-[#141414]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.12),transparent_40%)] opacity-0 transition group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500/10 text-3xl">
                    🧠
                  </div>

                  <h3 className="text-3xl font-bold text-yellow-400">
                    Sou Mentor
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-7">
                    Compartilhe sua experiência, ajude empreendedores,
                    desenvolva líderes e gere impacto através da sua trajetória.
                  </p>

                  <div className="mt-8 flex items-center gap-2 font-semibold text-yellow-400">
                    Continuar
                    <span className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>

              {/* EMPREENDEDOR */}
              <Link
                href="/cadastro/mentorado"
                className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#101010] p-8 transition-all duration-300 hover:border-yellow-500/50 hover:bg-[#141414]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.08),transparent_40%)] opacity-0 transition group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500/10 text-3xl">
                    🚀
                  </div>

                  <h3 className="text-3xl font-bold text-white">
                    Sou Empreendedor
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-7">
                    Encontre mentores especializados, acelere seu crescimento
                    e receba direcionamento estratégico para seus desafios.
                  </p>

                  <div className="mt-8 flex items-center gap-2 font-semibold text-yellow-400">
                    Continuar
                    <span className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="mt-10 text-center text-sm text-zinc-500">
              Já possui uma conta?{' '}
              <Link
                href="/login"
                className="font-medium text-yellow-400 hover:text-yellow-300"
              >
                Fazer login
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}