import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import {
  ArrowLeft,
  BookOpen,
  MapPin,
  Globe,
  ExternalLink,
  Clock,
  PlayCircle,
  FileText,
} from 'lucide-react';
import { notFound } from 'next/navigation';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const dynamic = 'force-dynamic';

export default async function MentorPerfilPage({ params }: PageProps) {
  const { id } = await params;

  const mentor = await prisma.mentorProfile.findFirst({
    where: {
      OR: [
        { id },
        { userId: id },
      ],
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      // Mantido no plural de acordo com seu Client gerado
      cursos: {
        include: {
          modulos: {
            orderBy: {
              ordem: 'asc',
            },
            include: {
              aulas: {
                orderBy: {
                  ordem: 'asc',
                },
              },
            },
          },
        },
      },
    },
  });

  if (!mentor) {
    notFound();
  }

  const nomeMentor = mentor.professionalName || mentor.user?.name || 'Mentor';
  const listaCursos = mentor.cursos || [];

  return (
    <main className="min-h-screen bg-[#070707] px-4 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/mentores"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Voltar para mentores
        </Link>

        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          <div className="h-32 bg-gradient-to-r from-yellow-500/20 via-white/5 to-transparent" />

          <div className="p-6 md:p-8">
            <div className="-mt-20 flex flex-col gap-6 md:flex-row md:items-end">
              <div className="relative h-32 w-32 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
                {mentor.avatarUrl ? (
                  <Image
                    src={mentor.avatarUrl}
                    alt={nomeMentor}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-yellow-400">
                    {nomeMentor[0]}
                  </div>
                )}
              </div>

              <div className="flex-1 pb-1">
                <h1 className="text-3xl font-bold md:text-5xl">
                  {nomeMentor}
                </h1>

                <p className="mt-2 text-zinc-400">
                  {mentor.currentRole || 'Mentor'}
                  {mentor.currentCompany ? ` • ${mentor.currentCompany}` : ''}
                </p>

                <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-300">
                  {mentor.city && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2">
                      <MapPin size={16} />
                      {mentor.city}
                      {mentor.country ? `, ${mentor.country}` : ''}
                    </span>
                  )}

                  {mentor.website && (
                    <a
                      href={mentor.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 hover:bg-white/10"
                    >
                      <Globe size={16} />
                      Website
                    </a>
                  )}

                  {mentor.linkedin && (
                    <a
                      href={mentor.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 hover:bg-white/10"
                    >
                      <ExternalLink size={16} />
                      Linkedin
                    </a>
                  )}

                  {mentor.instagram && (
                    <a
                      href={mentor.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 hover:bg-white/10"
                    >
                      <ExternalLink size={16} />
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>

            {mentor.bio && (
              <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5">
                <h2 className="text-xl font-semibold">Sobre</h2>
                {/* 🌟 Correção aqui: Injetando HTML de forma segura para interpretar as tags vindas do banco */}
                <div 
                  className="mt-3 text-sm leading-7 text-zinc-300 RichText_HTML_Container"
                  dangerouslySetInnerHTML={{ __html: mentor.bio }}
                />
              </div>
            )}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5 flex items-center gap-3">
            <BookOpen className="text-yellow-400" />
            <h2 className="text-2xl font-bold">Cursos deste mentor</h2>
          </div>

          {listaCursos.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-zinc-400">
              Este mentor ainda não possui cursos cadastrados.
            </div>
          ) : (
            <div className="grid gap-5">
              {listaCursos.map((curso) => (
                <article
                  key={curso.id}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="text-2xl font-bold">{curso.titulo}</h3>

                  {curso.descricao && (
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {curso.descricao}
                    </p>
                  )}

                  <div className="mt-6 space-y-4">
                    {(curso.modulos || []).map((modulo, index) => (
                      <div
                        key={modulo.id}
                        className="rounded-2xl border border-white/10 bg-black/30 p-4"
                      >
                        <h4 className="font-semibold">
                          Módulo {index + 1}: {modulo.nome}
                        </h4>

                        {modulo.descricao && (
                          <p className="mt-1 text-sm text-zinc-500">
                            {modulo.descricao}
                          </p>
                        )}

                        {modulo.aulas && modulo.aulas.length > 0 ? (
                          <ul className="mt-4 space-y-2">
                            {modulo.aulas.map((aula) => (
                              <li
                                key={aula.id}
                                className="rounded-xl border border-white/10 bg-white/5 p-3"
                              >
                                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                  <div>
                                    <div className="flex items-center gap-2">
                                      {aula.tipoConteudo === 'pdf' ||
                                      aula.tipoConteudo === 'doc' ? (
                                        <FileText size={16} className="text-yellow-400" />
                                      ) : (
                                        <PlayCircle size={16} className="text-yellow-400" />
                                      )}

                                      <span className="font-medium text-zinc-200">
                                        {aula.titulo}
                                      </span>
                                    </div>

                                    {aula.descricao && (
                                      <p className="mt-1 text-sm text-zinc-500">
                                        {aula.descricao}
                                      </p>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                                    {aula.duracao && (
                                      <span className="inline-flex items-center gap-1">
                                        <Clock size={14} />
                                        {aula.duracao}
                                      </span>
                                    )}

                                    <span className="rounded-full bg-white/5 px-2 py-1">
                                      {aula.tipoConteudo}
                                    </span>

                                    {aula.gratuita && (
                                      <span className="rounded-full bg-yellow-400 px-2 py-1 font-semibold text-black">
                                        Grátis
                                      </span>
                                    )}

                                    {aula.conteudoUrl && (
                                      <a
                                        href={aula.conteudoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-zinc-200 hover:bg-white/20"
                                      >
                                        Abrir
                                        <ExternalLink size={13} />
                                      </a>
                                    )}
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-3 text-sm text-zinc-500">
                            Nenhuma aula cadastrada neste módulo.
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}