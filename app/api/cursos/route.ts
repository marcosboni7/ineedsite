import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      titulo,
      descricao = '',
      mentorId,
      modulos = [],
    } = body;

    if (!titulo?.trim()) {
      return NextResponse.json(
        { error: 'O título do curso é obrigatório.' },
        { status: 400 }
      );
    }

    if (!mentorId) {
      return NextResponse.json(
        { error: 'O ID do mentor é obrigatório.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(modulos)) {
      return NextResponse.json(
        { error: 'A estrutura de módulos deve ser uma lista válida.' },
        { status: 400 }
      );
    }

    const modulosFormatados = modulos
      .filter((modulo: any) => modulo?.nome?.trim())
      .map((modulo: any, moduloIndex: number) => ({
        nome: modulo.nome.trim(),
        descricao: modulo.descricao?.trim() || '',
        ordem: modulo.ordem ?? moduloIndex + 1,

        aulas: {
          create: Array.isArray(modulo.aulas)
            ? modulo.aulas
                .filter((aula: any) => aula?.titulo?.trim())
                .map((aula: any, aulaIndex: number) => ({
                  titulo: aula.titulo.trim(),
                  descricao: aula.descricao?.trim() || '',
                  tipoConteudo: aula.tipoConteudo || 'youtube',
                  conteudoUrl: aula.conteudoUrl?.trim() || '',
                  duracao: aula.duracao?.trim() || '',
                  gratuita: Boolean(aula.gratuita),
                  ordem: aula.ordem ?? aulaIndex + 1,
                }))
            : [],
        },
      }));

    const novoCurso = await prisma.curso.create({
      data: {
        titulo: titulo.trim(),
        descricao: descricao?.trim() || '',
        mentorId,

        modulos: {
          create: modulosFormatados,
        },
      },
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
    });

    return NextResponse.json(novoCurso, { status: 201 });
  } catch (error) {
    console.error('[POST_CURSO_ERROR]:', error);

    return NextResponse.json(
      { error: 'Erro interno ao salvar a grade curricular.' },
      { status: 500 }
    );
  }
}