import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Função auxiliar para garantir que a requisição é de um administrador logado
async function checkAdminAuth() {
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get('admin_session')?.value === 'true';
  return isAdmin;
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Proteção de Segurança de Back-end
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ success: false, message: 'Não autorizado.' }, { status: 401 });
    }

    const { id } = await params;

    // 2. Remove o perfil de mentor vinculado primeiro (ou o usuário inteiro se preferir)
    await prisma.mentorProfile.deleteMany({
      where: { userId: id }
    });

    return NextResponse.json({ success: true, message: 'Mentor removido com sucesso!' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Erro ao remover mentor.' }, { status: 500 });
  }
}