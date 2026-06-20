import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json(
      { error: 'User ID é obrigatório' },
      { status: 400 }
    );
  }

  try {
    const perfil = await prisma.mentoradoProfile.findUnique({
      where: { userId },
      include: { user: true },
    });

    if (!perfil) {
      return NextResponse.json({}, { status: 200 });
    }

    return NextResponse.json(perfil, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar mentorado.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const {
      userId,
      name,
      email,
      password,
      profileData = {},
    } = body;

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID não foi fornecido.' },
        { status: 400 }
      );
    }

    if (!name) {
      return NextResponse.json(
        { error: 'Nome é obrigatório.' },
        { status: 400 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { error: 'E-mail é obrigatório.' },
        { status: 400 }
      );
    }

    // 1. Busca o usuário existente para checar o papel atual dele
    let usuario = await prisma.user.findUnique({
      where: { id: userId },
    });

    // 🔒 DEFESA ABSOLUTA: Se o usuário já existe e é um MENTOR, impede a alteração!
    if (usuario && usuario.role === 'MENTOR') {
      return NextResponse.json(
        { error: 'Acesso negado. Um usuário com o papel de MENTOR não pode se tornar um Mentorado.' },
        { status: 403 }
      );
    }

    const passwordHash =
      password && String(password).trim().length >= 6
        ? await bcrypt.hash(String(password), 10)
        : null;

    if (!usuario) {
      // Se o usuário não existe, valida o e-mail duplicado antes de criar
      const emailExistente = await prisma.user.findUnique({
        where: { email },
      });

      if (emailExistente) {
        return NextResponse.json(
          { error: 'Este e-mail já está cadastrado.' },
          { status: 400 }
        );
      }

      if (!passwordHash) {
        return NextResponse.json(
          { error: 'Senha é obrigatória para criar o usuário.' },
          { status: 400 }
        );
      }

      // Cria um usuário estritamente como MENTORADO
      usuario = await prisma.user.create({
        data: {
          id: userId,
          name,
          email,
          password: passwordHash,
          role: 'MENTORADO',
        },
      });
    } else {
      // Se ele já existe e passou no teste do MENTOR, atualiza mantendo a role correta
      await prisma.user.update({
        where: { id: userId },
        data: {
          name,
          email,
          ...(passwordHash ? { password: passwordHash } : {}),
          role: 'MENTORADO', // Mantido seguro pois filtramos os Mentores no bloco acima
        },
      });
    }

    // 2. Cria ou atualiza as informações detalhadas na tabela MentoradoProfile
    const perfilAtualizado = await prisma.mentoradoProfile.upsert({
      where: { userId },
      update: {
        whatsapp: profileData.whatsapp,
        linkedin: profileData.linkedin,
        instagram: profileData.instagram,
        city: profileData.city,
        country: profileData.country,
        bio: profileData.bio,

        companyName: profileData.company?.name,
        foundingYear: profileData.company?.foundationYear,
        industry: profileData.company?.sector,
        currentStage: profileData.company?.stage,
        employeeCount: profileData.company?.employees,
        annualRevenue: profileData.company?.revenue,
        operatingCountries: profileData.company?.countries,
        companyWebsite: profileData.company?.website,
        businessModel: profileData.company?.model
          ? JSON.stringify(profileData.company.model)
          : null,

        mainExperience: profileData.founder?.mainExperience,
        experienceYears: profileData.founder?.experienceYears,
        hasOtherBusinesses: profileData.founder?.hasOtherBusinesses,
        biggestResult: profileData.founder?.mainResult,
        biggestDesafio: profileData.founder?.mainChallenge,

        maturityDiagnostic: profileData.maturityDiagnosis || {},

        wantedMentorshipAreas: profileData.matchPreferences?.themes || [],
        objective: profileData.objectives12Months?.description,

        learningPreference: profileData.behavioral?.learningPreference,
        mentorStylePreference: profileData.behavioral?.mentorStyle,
        desiredFrequency: profileData.behavioral?.frequency,

        acceptedTerms: profileData.consent?.acceptedTerms || false,
        acceptedLgpd: profileData.consent?.acceptedLgpd || false,
        acceptedImageUse: profileData.consent?.acceptedImageUse || false,
        acceptedMarketing: profileData.consent?.acceptedMarketing || false,
      },
      create: {
        userId,
        whatsapp: profileData.whatsapp,
        linkedin: profileData.linkedin,
        instagram: profileData.instagram,
        city: profileData.city,
        country: profileData.country,
        bio: profileData.bio || 'Sem biografia cadastrada.',

        companyName: profileData.company?.name || 'Não Informada',
        foundingYear: profileData.company?.foundationYear,
        industry: profileData.company?.sector || 'Geral',
        currentStage: profileData.company?.stage || 'Não Definido',
        employeeCount: profileData.company?.employees,
        annualRevenue: profileData.company?.revenue,
        operatingCountries: profileData.company?.countries,
        companyWebsite: profileData.company?.website,
        businessModel: profileData.company?.model
          ? JSON.stringify(profileData.company.model)
          : null,

        mainExperience: profileData.founder?.mainExperience,
        experienceYears: profileData.founder?.experienceYears,
        hasOtherBusinesses: profileData.founder?.hasOtherBusinesses,
        biggestResult: profileData.founder?.mainResult,
        biggestDesafio: profileData.founder?.mainChallenge,

        maturityDiagnostic: profileData.maturityDiagnosis || {},

        wantedMentorshipAreas: profileData.matchPreferences?.themes || [],
        objective: profileData.objectives12Months?.description,

        learningPreference: profileData.behavioral?.learningPreference,
        mentorStylePreference: profileData.behavioral?.mentorStyle,
        desiredFrequency: profileData.behavioral?.frequency,

        acceptedTerms: profileData.consent?.acceptedTerms || false,
        acceptedLgpd: profileData.consent?.acceptedLgpd || false,
        acceptedImageUse: profileData.consent?.acceptedImageUse || false,
        acceptedMarketing: profileData.consent?.acceptedMarketing || false,
      },
    });

    return NextResponse.json(
      { success: true, perfilAtualizado },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Erro na rota PUT de mentorados:', error);

    return NextResponse.json(
      { error: error.message || 'Erro interno no servidor.' },
      { status: 500 }
    );
  }
}