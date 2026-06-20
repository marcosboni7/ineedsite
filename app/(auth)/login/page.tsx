'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || 'Erro ao fazer login.');
      }

      const userId = data?.user?.id || data?.id || data?.userId || '';

      if (userId) {
        localStorage.setItem('userId', userId);
      }

      const userRole = data?.user?.role || data?.role;

      if (userRole === 'MENTORADO') {
        router.push('https://www.usementor.online/mentorados');
      } else {
        router.push('/mentores');
      }

      router.refresh();
    } catch (err: any) {
      setError(err?.message || 'Erro ao fazer login.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
        {/* LADO ESQUERDO */}
        <section className="relative hidden overflow-hidden bg-[#0b0b0b] lg:flex lg:items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(234,179,8,0.08),transparent_35%)]" />

          <div className="relative z-10 max-w-[760px] px-16 xl:px-24">
            <p className="mb-12 text-xs font-bold uppercase tracking-[0.55em] text-yellow-500">
              ACESSO SEGURO
            </p>

            <h1 className="text-[48px] font-black leading-[1.12] tracking-[-0.045em] xl:text-[58px]">
              Sua mentoria merece um
              <br />
              <span className="text-yellow-400">
                ecossistema à altura
              </span>
              <br />
              do que você entrega.
            </h1>

            <p className="mt-9 max-w-[620px] text-xl font-medium leading-[1.8] text-zinc-500">
              Criamos o ambiente que faltava: estruturado, premium
              e feito por quem entende que um mentor não vende sessão,
              entrega transformação.
            </p>

            <div className="mt-12 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3">
              <span className="text-yellow-500">◇</span>

              <span className="text-sm font-semibold tracking-wide text-yellow-500">
                Ambiente premium · Acesso exclusivo
              </span>
            </div>
          </div>
        </section>

        {/* LADO DIREITO */}
        <section className="relative flex min-h-screen items-center justify-center border-l border-white/5 bg-[#080808] px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(234,179,8,0.06),transparent_32%)]" />

          <div className="relative z-10 w-full max-w-[390px]">
            <div className="mb-8">
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-500/25 bg-yellow-500/10">
                <span className="text-lg font-black text-yellow-400">
                  H
                </span>
              </div>

              <h2 className="text-4xl font-black tracking-[-0.04em]">
                Entrar
              </h2>

              <p className="mt-3 text-sm text-zinc-500">
                Informe suas credenciais para acessar sua conta.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-400">
                  E-mail
                </label>

                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="seu@email.com"
                  className="h-13 w-full rounded-xl border border-white/10 bg-[#111111] px-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-400">
                  Senha
                </label>

                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="h-13 w-full rounded-xl border border-white/10 bg-[#111111] px-4 pr-14 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-yellow-500/70 focus:ring-4 focus:ring-yellow-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-yellow-500/10 hover:text-yellow-400"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end pt-1">
                <Link
                  href="/recuperar-senha"
                  className="text-sm font-semibold text-yellow-400 hover:text-yellow-300"
                >
                  Esqueceu a senha?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="h-13 w-full rounded-xl bg-yellow-400 font-black text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-zinc-500">
              Não tem uma conta?{' '}
              <Link
                href="/cadastro"
                className="font-bold text-yellow-400 hover:text-yellow-300"
              >
                Cadastre-se
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}