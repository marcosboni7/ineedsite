import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 1. CADASTRO / ATUALIZAÇÃO VIA FORMULÁRIO DE ENTRADA (UPSERT COMPLETO)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      userId,
      avatar,
      image,
      avatarUrl,
      foto,
      photo,
      professionalName,
      whatsapp,
      currentRole,
      currentCompany,
      city,
      country,
      bio,
      specialties,
      businessStage,
      mentorshipType,
      linkedin,
      calendarLink,
      experienceTime,
      languages,
      hasFoundedCompanies,
      foundedCompaniesCount,
      hasSoldCompanies,
      hasRaisedInvestment,
      hasLedTeams,
      ledPeopleCount,
      mentorshipYears,
      mentoredPeopleCount,
      hasIncubatorHistory,
      incubatorsList,
      // --- NOVOS CAMPOS ADICIONADOS ---
      instagram,
      website,
      mission,
      videoUrl,
      pitchReason,
      otherSpecialties,
      mainResults,
      mentoredCompaniesCount,
      workPreference,
      idealFrequency,
      format,
      idealRevenue,
      availableHoursPerMonth,
      simultaneousMentorees,
      timezone,
      publishedBooks,
      certifications,
      talks,
      eventsParticipation,
      teachingInstitutions,
      mediaAppearances,
      nonNegotiableValues,
      legacy,
      mostImportantQuestion,
      urgentMentorshipLink,
      acceptedTerms,
      acceptedLgpd,
      acceptedImageUse,
      acceptedMarketing,
      mentorshipStyles,
    } = body;

    const avatarFinal = avatarUrl || avatar || image || foto || photo || '';

    if (!userId) {
      return NextResponse.json(
        { error: 'ID do usuário é obrigatório.' },
        { status: 400 }
      );
    }

    const updatedProfile = await prisma.mentorProfile.upsert({
      where: { userId },
      update: {
        avatarUrl: avatarFinal,
        professionalName: professionalName || '',
        whatsapp: whatsapp || '',
        currentRole: currentRole || '',
        currentCompany: currentCompany || '',
        city: city || '',
        country: country || '',
        bio: bio || '',
        specialties: specialties || [],
        businessStage: businessStage || [],
        mentorshipType: mentorshipType || 'Gratuita',
        linkedin: linkedin || '',
        calendarLink: calendarLink || '',
        experienceTime: experienceTime || '',
        languages: languages || '',
        hasFoundedCompanies: hasFoundedCompanies || 'Não',
        foundedCompaniesCount: Number(foundedCompaniesCount) || 0,
        hasSoldCompanies: hasSoldCompanies || 'Não',
        hasRaisedInvestment: hasRaisedInvestment || 'Não',
        hasLedTeams: hasLedTeams || 'Não',
        ledPeopleCount: Number(ledPeopleCount) || 0,
        mentorshipYears: Number(mentorshipYears) || 0,
        mentoredPeopleCount: mentoredPeopleCount || '0-10',
        hasIncubatorHistory: hasIncubatorHistory || 'Não',
        incubatorsList: incubatorsList || '',
        // --- NOVOS CAMPOS ---
        instagram: instagram || '',
        website: website || '',
        mission: mission || '',
        videoUrl: videoUrl || '',
        pitchReason: pitchReason || '',
        otherSpecialties: otherSpecialties || '',
        mainResults: mainResults || '',
        mentoredCompaniesCount: Number(mentoredCompaniesCount) || 0,
        workPreference: workPreference || '',
        idealFrequency: idealFrequency || '',
        format: format || '',
        idealRevenue: idealRevenue || '',
        availableHoursPerMonth: Number(availableHoursPerMonth) || 0,
        simultaneousMentorees: Number(simultaneousMentorees) || 0,
        timezone: timezone || 'GMT-3',
        publishedBooks: publishedBooks || '',
        certifications: certifications || '',
        talks: talks || '',
        eventsParticipation: eventsParticipation || '',
        teachingInstitutions: teachingInstitutions || '',
        mediaAppearances: mediaAppearances || '',
        nonNegotiableValues: nonNegotiableValues || '',
        legacy: legacy || '',
        mostImportantQuestion: mostImportantQuestion || '',
        urgentMentorshipLink: urgentMentorshipLink || '',
        acceptedTerms: Boolean(acceptedTerms),
        acceptedLgpd: Boolean(acceptedLgpd),
        acceptedImageUse: Boolean(acceptedImageUse),
        acceptedMarketing: Boolean(acceptedMarketing),
        mentorshipStyles: mentorshipStyles || [],
      },
      create: {
        userId,
        avatarUrl: avatarFinal,
        professionalName: professionalName || '',
        whatsapp: whatsapp || '',
        currentRole: currentRole || '',
        currentCompany: currentCompany || '',
        city: city || '',
        country: country || '',
        bio: bio || '',
        specialties: specialties || [],
        businessStage: businessStage || [],
        mentorshipType: mentorshipType || 'Gratuita',
        linkedin: linkedin || '',
        calendarLink: calendarLink || '',
        experienceTime: experienceTime || '',
        languages: languages || '',
        hasFoundedCompanies: hasFoundedCompanies || 'Não',
        foundedCompaniesCount: Number(foundedCompaniesCount) || 0,
        hasSoldCompanies: hasSoldCompanies || 'Não',
        hasRaisedInvestment: hasRaisedInvestment || 'Não',
        hasLedTeams: hasLedTeams || 'Não',
        ledPeopleCount: Number(ledPeopleCount) || 0,
        mentorshipYears: Number(mentorshipYears) || 0,
        mentoredPeopleCount: mentoredPeopleCount || '0-10',
        hasIncubatorHistory: hasIncubatorHistory || 'Não',
        incubatorsList: incubatorsList || '',
        // --- NOVOS CAMPOS ---
        instagram: instagram || '',
        website: website || '',
        mission: mission || '',
        videoUrl: videoUrl || '',
        pitchReason: pitchReason || '',
        otherSpecialties: otherSpecialties || '',
        mainResults: mainResults || '',
        mentoredCompaniesCount: Number(mentoredCompaniesCount) || 0,
        workPreference: workPreference || '',
        idealFrequency: idealFrequency || '',
        format: format || '',
        idealRevenue: idealRevenue || '',
        availableHoursPerMonth: Number(availableHoursPerMonth) || 0,
        simultaneousMentorees: Number(simultaneousMentorees) || 0,
        timezone: timezone || 'GMT-3',
        publishedBooks: publishedBooks || '',
        certifications: certifications || '',
        talks: talks || '',
        eventsParticipation: eventsParticipation || '',
        teachingInstitutions: teachingInstitutions || '',
        mediaAppearances: mediaAppearances || '',
        nonNegotiableValues: nonNegotiableValues || '',
        legacy: legacy || '',
        mostImportantQuestion: mostImportantQuestion || '',
        urgentMentorshipLink: urgentMentorshipLink || '',
        acceptedTerms: Boolean(acceptedTerms),
        acceptedLgpd: Boolean(acceptedLgpd),
        acceptedImageUse: Boolean(acceptedImageUse),
        acceptedMarketing: Boolean(acceptedMarketing),
        mentorshipStyles: mentorshipStyles || [],
      },
    });

    // Garante que a role mude para MENTOR
    await prisma.user.update({
      where: { id: userId },
      data: { role: 'MENTOR' },
    });

    return NextResponse.json({ success: true, data: updatedProfile }, { status: 201 });
  } catch (error: any) {
    console.error('MENTOR_REGISTER_ERROR:', error);
    return NextResponse.json(
      { error: 'Erro interno ao processar o cadastro.', details: error?.message || 'Erro no banco.' },
      { status: 500 }
    );
  }
}

// 2. ATUALIZAÇÃO COMPLETA / PARCIAL (MÉTODO PUT)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    
    // Suporta receber direto no body ou encapsulado em profileData
    const data = body.profileData ? body.profileData : body;
    const { userId } = data;

    if (!userId) {
      return NextResponse.json(
        { error: 'ID do usuário é obrigatório para atualização.' },
        { status: 400 }
      );
    }

    const updatedProfile = await prisma.mentorProfile.update({
      where: { userId },
      data: {
        avatarUrl: data.avatar || data.avatarUrl || data.image || undefined,
        professionalName: data.professionalName,
        whatsapp: data.whatsapp,
        currentRole: data.currentRole,
        currentCompany: data.currentCompany,
        city: data.city,
        country: data.country,
        bio: data.bio,
        specialties: data.specialties,
        businessStage: data.businessStage,
        mentorshipType: data.mentorshipType,
        linkedin: data.linkedin,
        calendarLink: data.calendarLink,
        experienceTime: data.experienceTime,
        languages: data.languages,
        hasFoundedCompanies: data.hasFoundedCompanies,
        foundedCompaniesCount: data.foundedCompaniesCount !== undefined ? Number(data.foundedCompaniesCount) : undefined,
        hasSoldCompanies: data.hasSoldCompanies,
        hasRaisedInvestment: data.hasRaisedInvestment,
        hasLedTeams: data.hasLedTeams,
        ledPeopleCount: data.ledPeopleCount !== undefined ? Number(data.ledPeopleCount) : undefined,
        mentorshipYears: data.mentorshipYears !== undefined ? Number(data.mentorshipYears) : undefined,
        mentoredPeopleCount: data.mentoredPeopleCount,
        hasIncubatorHistory: data.hasIncubatorHistory,
        incubatorsList: data.incubatorsList,
        // --- ATUALIZAÇÃO DOS NOVOS CAMPOS ---
        instagram: data.instagram,
        website: data.website,
        mission: data.mission,
        videoUrl: data.videoUrl,
        pitchReason: data.pitchReason,
        otherSpecialties: data.otherSpecialties,
        mainResults: data.mainResults,
        mentoredCompaniesCount: data.mentoredCompaniesCount !== undefined ? Number(data.mentoredCompaniesCount) : undefined,
        workPreference: data.workPreference,
        idealFrequency: data.idealFrequency,
        format: data.format,
        idealRevenue: data.idealRevenue,
        availableHoursPerMonth: data.availableHoursPerMonth !== undefined ? Number(data.availableHoursPerMonth) : undefined,
        simultaneousMentorees: data.simultaneousMentorees !== undefined ? Number(data.simultaneousMentorees) : undefined,
        timezone: data.timezone,
        publishedBooks: data.publishedBooks,
        certifications: data.certifications,
        talks: data.talks,
        eventsParticipation: data.eventsParticipation,
        teachingInstitutions: data.teachingInstitutions,
        mediaAppearances: data.mediaAppearances,
        nonNegotiableValues: data.nonNegotiableValues,
        legacy: data.legacy,
        mostImportantQuestion: data.mostImportantQuestion,
        urgentMentorshipLink: data.urgentMentorshipLink,
        acceptedTerms: data.acceptedTerms !== undefined ? Boolean(data.acceptedTerms) : undefined,
        acceptedLgpd: data.acceptedLgpd !== undefined ? Boolean(data.acceptedLgpd) : undefined,
        acceptedImageUse: data.acceptedImageUse !== undefined ? Boolean(data.acceptedImageUse) : undefined,
        acceptedMarketing: data.acceptedMarketing !== undefined ? Boolean(data.acceptedMarketing) : undefined,
        mentorshipStyles: data.mentorshipStyles,
      },
    });

    return NextResponse.json({ success: true, data: updatedProfile }, { status: 200 });
  } catch (error: any) {
    console.error('MENTOR_UPDATE_ERROR:', error);
    return NextResponse.json(
      { error: 'Erro interno ao atualizar perfil do mentor.', details: error?.message || 'Erro no banco.' },
      { status: 500 }
    );
  }
}

// 3. BUSCA INDIVIDUALE OU LISTAGEM GERAL (MÉTODO GET)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    // Se um userId for passado na URL (Ex: /api/mentores?userId=123), busca o perfil específico desse mentor
    if (userId) {
      const profile = await prisma.mentorProfile.findUnique({
        where: { userId },
      });

      if (!profile) {
        return NextResponse.json({ error: 'Perfil não encontrado.' }, { status: 404 });
      }

      // Retorna estruturado de forma idêntica ao esperado no estado inicial do front
      return NextResponse.json({
        profileData: {
          ...profile,
          avatar: profile.avatarUrl, // Garante compatibilidade visual entre avatar e avatarUrl
        }
      }, { status: 200 });
    }

    // Se NÃO passar userId, mantém o comportamento original de listar TODOS os mentores ativos
    const mentorsFromDb = await prisma.user.findMany({
      where: { role: 'MENTOR' },
      include: { mentorProfile: true },
      orderBy: { createdAt: 'desc' },
    });

    const formattedMentors = mentorsFromDb.map((user) => {
      const profile = user.mentorProfile;
      const avatarFinal = profile?.avatarUrl || '';

      return {
        id: user.id,
        name: user.name,
        avatar: avatarFinal,
        image: avatarFinal,
        profileData: {
          ...profile,
          avatar: avatarFinal,
          image: avatarFinal,
          avatarUrl: avatarFinal,
          professionalName: profile?.professionalName || user.name,
          languages: profile?.languages || 'Português',
        },
      };
    });

    return NextResponse.json(formattedMentors, { status: 200 });
  } catch (error: any) {
    console.error('MENTORS_FETCH_ERROR:', error);
    return NextResponse.json(
      { error: 'Erro interno ao processar requisição.', details: error?.message || 'Erro desconhecido' },
      { status: 500 }
    );
  }
}