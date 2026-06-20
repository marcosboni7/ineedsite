import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    // Validação estrita solicitada
    if (username === 'mariah' && password === 'admin12') {
      const response = NextResponse.json(
        { success: true, message: 'Autenticado com sucesso!' },
        { status: 200 }
      );

      // Define um cookie seguro para o painel administrativo expirar em 1 dia
      response.cookies.set('admin_session', 'true', {
        httpOnly: true, // Impede leitura via scripts maliciosos (XSS)
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 horas
        path: '/',
      });

      return response;
    }

    return NextResponse.json(
      { success: false, message: 'Usuário ou senha inválidos.' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Erro interno no servidor.' },
      { status: 500 }
    );
  }
}