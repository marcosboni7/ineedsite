import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log('================ REGISTER DEBUG ================');
    console.log('BODY RECEBIDO:', JSON.stringify(body, null, 2));

    const { name, email, password, role, profileData = {} } = body;

    const normalizedRole = String(role || '').trim().toUpperCase();

    // Captura flexível de avatares/fotos enviados de qualquer herança
    const avatarFinal =
      profileData.avatarUrl ||
      profileData.avatar ||
      profileData.image ||
      profileData.imageUrl ||
      profileData.foto ||
      profileData.photo ||
      body.avatarUrl ||
      body.avatar ||
      body.image ||
      body.imageUrl ||
      body.foto ||
      body.photo ||
      '';

    console.log('ROLE REQUISITADA:', normalizedRole);
    console.log('WHATSAPP PRESENTE:', Boolean(profileData?.whatsapp));

    // 1. Validação de campos vitais
    if (!name || !email || !password || !normalizedRole) {
      return NextResponse.json(
        { error: 'Campos básicos (Nome, Email, Senha, Role) não informados.' },
        { status: 400 }
      );
    }

    // 2. Validação do WhatsApp obrigatório para os perfis
    if (
      (normalizedRole === 'MENTOR' || normalizedRole === 'MENTORADO') &&
      !profileData?.whatsapp
    ) {
      return NextResponse.json(
        { error: 'O número de WhatsApp é obrigatório.' },
        { status: 400 }
      );
    }

    // 3. Verifica se o e-mail já existe
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      return NextResponse.json(
        { error: 'Este e-mail já está em uso.' },
        { status: 400 }
      );
    }

    // Hash seguro da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tratamento seguro para converter o modelo de negócio vindo do front (Array -> String JSON)
    let businessModelString = '';
    if (profileData.businessModel) {
      businessModelString = typeof profileData.businessModel === 'string' 
        ? profileData.businessModel 
        : JSON.stringify(profileData.businessModel);
    }

    console.log('EXECUTANDO OPERAÇÃO NO PRISMA...');

    // Criação do usuário condicional e limpa baseado na Role exata
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: normalizedRole === 'MENTOR' ? 'MENTOR' : 'MENTORADO',

        // Se for MENTOR, cria a tabela extendida de mentor
        mentorProfile:
          normalizedRole === 'MENTOR'
            ? {
                create: {
                  avatarUrl: avatarFinal,
                  professionalName: profileData.professionalName || '',
                  whatsapp: profileData.whatsapp || '',
                  city: profileData.city || '',
                  country: profileData.country || '',
                  languages: profileData.languages || '',
                  linkedin: profileData.linkedin || '',
                  instagram: profileData.instagram || '',
                  website: profileData.website || '',
                  bio: profileData.bio || '',
                  mission: profileData.mission || '',
                  videoUrl: profileData.videoUrl || '',
                  pitchReason: profileData.pitchReason || '',
                  currentRole: profileData.currentRole || '',
                  currentCompany: profileData.currentCompany || '',
                  experienceTime: profileData.experienceTime || '',
                  hasFoundedCompanies: profileData.hasFoundedCompanies || 'Não',
                  foundedCompaniesCount: Number(profileData.foundedCompaniesCount) || 0,
                  hasSoldCompanies: profileData.hasSoldCompanies || 'Não',
                  hasRaisedInvestment: profileData.hasRaisedInvestment || 'Não',
                  hasLedTeams: profileData.hasLedTeams || 'Não',
                  ledPeopleCount: Number(profileData.ledPeopleCount) || 0,
                  specialties: profileData.specialties || [],
                  otherSpecialties: profileData.otherSpecialties || '',
                  mainResults: profileData.mainResults || '',
                  mentorshipYears: Number(profileData.mentorshipYears) || 0,
                  mentoredPeopleCount: profileData.mentoredPeopleCount || '0-10',
                  mentoredCompaniesCount: Number(profileData.mentoredCompaniesCount) || 0,
                  hasIncubatorHistory: profileData.hasIncubatorHistory || 'Não',
                  incubatorsList: profileData.incubatorsList || '',
                  mentorshipStyles: profileData.mentorshipStyles || [],
                  workPreference: profileData.workPreference || '',
                  idealFrequency: profileData.idealFrequency || '',
                  format: profileData.format || '',
                  businessStage: profileData.businessStage || [],
                  idealRevenue: profileData.idealRevenue || '',
                  availableHoursPerMonth: Number(profileData.availableHoursPerMonth) || 0,
                  simultaneousMentorees: Number(profileData.simultaneousMentorees) || 0,
                  timezone: profileData.timezone || 'GMT-3',
                  publishedBooks: profileData.publishedBooks || '',
                  certifications: profileData.certifications || '',
                  talks: profileData.talks || '',
                  eventsParticipation: profileData.eventsParticipation || '',
                  teachingInstitutions: profileData.teachingInstitutions || '',
                  mediaAppearances: profileData.mediaAppearances || '',
                  nonNegotiableValues: profileData.nonNegotiableValues || '',
                  legacy: profileData.legacy || '',
                  successCases: profileData.successCases || {},
                  matchScores: profileData.matchScores || { Estratégia: 5, Liderança: 4 },
                  mostImportantQuestion: profileData.mostImportantQuestion || '',
                  mentorshipType: profileData.mentorshipType || 'Gratuita',
                  calendarLink: profileData.calendarLink || '',
                  urgentMentorshipLink: profileData.urgentMentorshipLink || '',
                  acceptedTerms: Boolean(profileData.acceptedTerms),
                  acceptedLgpd: Boolean(profileData.acceptedLgpd),
                  acceptedImageUse: Boolean(profileData.acceptedImageUse),
                  acceptedMarketing: Boolean(profileData.acceptedMarketing),
                },
              }
            : undefined,

        // Se for MENTORADO, cria a tabela extendida de mentorado
        mentoradoProfile:
          normalizedRole === 'MENTORADO'
            ? {
                create: {
                  whatsapp: profileData.whatsapp || '',
                  linkedin: profileData.linkedin || '',
                  instagram: profileData.instagram || '',
                  city: profileData.city || '',
                  country: profileData.country || '',
                  bio: profileData.bio || '',
                  companyName: profileData.companyName || '',
                  foundingYear: Number(profileData.foundingYear) || null,
                  industry: profileData.industry || '',
                  businessModel: businessModelString, // Evita quebra salvando como String serializada
                  currentStage: profileData.currentStage || '',
                  employeeCount: profileData.employeeCount || '',
                  annualRevenue: profileData.annualRevenue || '',
                  operatingCountries: profileData.operatingCountries || '',
                  companyWebsite: profileData.companyWebsite || '',
                  mainExperience: profileData.mainExperience || '',
                  experienceYears: Number(profileData.experienceYears) || 0,
                  foundedCompaniesCount: Number(profileData.foundedCompaniesCount) || 0,
                  hasOtherBusinesses: profileData.hasOtherBusinesses || '',
                  biggestResult: profileData.biggestResult || '',
                  biggestDesafio: profileData.biggestDesafio || profileData.mainChallenge || '',
                  maturityDiagnostic: profileData.maturityDiagnostic || {
                    strategy: 3,
                    marketing: 3,
                    sales: 3,
                    leadership: 3,
                    finance: 3,
                    technology: 3,
                    peopleManagement: 3,
                    fundraising: 3,
                    processes: 3,
                    ai: 3,
                  },
                  learningPreference: profileData.learningPreference || '',
                  mentorStylePreference: profileData.mentorStylePreference || '',
                  desiredFrequency: profileData.desiredFrequency || '',
                  objective: profileData.objective || profileData.whereIn12Months || '',
                  monthlyRevenue: profileData.monthlyRevenue || '',
                  targetAudience: profileData.targetAudience || '',
                  mainChallenges: profileData.mainChallenges || profileData.mainChallenge || '',
                  goals: profileData.goals || '',
                  wantedMentorshipAreas: profileData.wantedMentorshipAreas || profileData.mentorshipThemes || [],
                  otherMentorshipArea: profileData.otherMentorshipArea || '',
                  preferredMentorStyle: profileData.preferredMentorStyle || profileData.mentorStylePreference || '',
                  availability: profileData.availability || '',
                  preferredFormat: profileData.preferredFormat || '',
                  urgencyLevel: profileData.urgencyLevel || '',
                  website: profileData.website || profileData.companyWebsite || '',
                  pitchDeckUrl: profileData.pitchDeckUrl || '',
                  videoUrl: profileData.videoUrl || '',
                  matchScores: profileData.matchScores || {},
                  extraAnswers: {
                    ...profileData,
                    avatarUrl: avatarFinal,
                    hasFailedCompany: profileData.hasFailedCompany || '',
                    objectives: profileData.objectives || [],
                    singleProblem90Days: profileData.singleProblem90Days || '',
                  },
                  acceptedTerms: Boolean(profileData.acceptedTerms),
                  acceptedLgpd: Boolean(profileData.acceptedLgpd),
                  acceptedImageUse: Boolean(profileData.acceptedImageUse),
                  acceptedMarketing: Boolean(profileData.acceptedMarketing),
                },
              }
            : undefined,
      },
      include: {
        mentorProfile: true,
        mentoradoProfile: true,
      },
    });

    console.log('================ REGISTER SUCCESS ================');
    console.log('USUÁRIO CRIADO COM SUCESSO:', user.id);
    console.log('ROLE SALVA:', user.role);
    console.log('POSSUI PROFILE MENTORADO:', Boolean(user.mentoradoProfile));
    console.log('==================================================');

    return NextResponse.json(
      {
        message: 'Conta criada com sucesso!',
        userId: user.id,
        debug: {
          roleOriginal: role,
          normalizedRole,
          hasMentorProfile: Boolean(user.mentorProfile),
          hasMentoradoProfile: Boolean(user.mentoradoProfile),
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('================ REGISTER ERROR ================');
    console.error('REGISTRATION_ERROR:', error);
    console.error('ERROR MESSAGE:', error?.message);
    console.error('ERROR CODE:', error?.code);
    console.error('ERROR META:', error?.meta);
    console.error('================================================');

    return NextResponse.json(
      {
        error: 'Erro interno ao processar o cadastro.',
        details: error?.message || 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}