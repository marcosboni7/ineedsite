import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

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
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ success: false, message: 'Não autorizado.' }, { status: 401 });
    }

    const { id } = await params;

    // Remove o perfil de mentorado vinculado
    await prisma.mentoradoProfile.deleteMany({
      where: { userId: id }
    });

    return NextResponse.json({ success: true, message: 'Mentorado removido com sucesso!' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Erro ao remover mentorado.' }, { status: 500 });
  }
}