import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import ListaMentoradosClient from './ListaMentoradosClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function safeJson(value: any, fallback: any = {}) {
  try {
    if (!value) return fallback;
    if (typeof value === 'string') return JSON.parse(value);
    return value;
  } catch {
    return fallback;
  }
}

function safeArray(value: any): string[] {
  try {
    if (!value) return [];

    if (Array.isArray(value)) return value;

    if (typeof value === 'string') {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    }

    return [];
  } catch {
    return [];
  }
}

export default async function MentoradosPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  const currentUser = userId
    ? await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          mentorProfile: {
            select: {
              avatarUrl: true,
              professionalName: true,
            },
          },
          mentoradoProfile: true,
        },
      })
    : null;

  const usuariosMentorados = await prisma.user.findMany({
    where: {
      role: 'MENTORADO',
    },
    include: {
      mentoradoProfile: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const mentoradosFormatados = usuariosMentorados.map((usuario) => {
    const perfil = (usuario.mentoradoProfile as any) || {};

    const userProfileData = safeJson((usuario as any).profileData, {});
    const perfilProfileData = safeJson(perfil.profileData, {});
    const extraAnswers = safeJson(perfil.extraAnswers, {});

    const data = {
      ...userProfileData,
      ...perfilProfileData,
      ...extraAnswers,
      ...perfil,
    };

    const getField = (keys: string | string[], fallback: any = undefined) => {
      const keyList = Array.isArray(keys) ? keys : [keys];

      for (const key of keyList) {
        if (
          data[key] !== undefined &&
          data[key] !== null &&
          data[key] !== ''
        ) {
          return data[key];
        }
      }

      return fallback;
    };

    const maturityDiagnostic =
      getField('maturityDiagnostic') || {
        strategy: getField('maturityStrategy', 3),
        marketing: getField('maturityMarketing', 3),
        sales: getField('maturitySales', 3),
        leadership: getField('maturityLeadership', 3),
        finance: getField('maturityFinance', 3),
        technology: getField('maturityTechnology', 3),
        peopleManagement: getField('maturityPeopleManagement', 3),
        fundraising: getField('maturityFundraising', 3),
        processes: getField('maturityProcesses', 3),
        ai: getField('maturityAI', 3),
      };

    return {
      id: usuario.id,
      name: usuario.name || getField('name', 'Sem Nome'),
      email: usuario.email || getField('email', ''),
      bio: getField('bio', 'Sem biografia cadastrada.'),

      imageUrl: getField([
        'avatarUrl',
        'avatar',
        'image',
        'imageUrl',
        'foto',
        'photo',
      ]),

      planType: getField('planType', 'GRATUITA'),

      whatsapp: getField('whatsapp'),
      linkedin: getField('linkedin'),
      instagram: getField('instagram'),
      city: getField('city'),
      country: getField('country'),

      company: {
        name: getField(['companyName', 'company'], 'Não Informada'),
        foundationYear: getField(['foundingYear', 'foundationYear']),
        sector: getField(['industry', 'businessSector', 'sector'], 'Geral'),
        businessModel: safeArray(getField('businessModel')),
        stage: getField(['currentStage', 'stage'], 'Não Definido'),
        employeesCount: getField(
          ['employeeCount', 'employeesCount', 'teamSize'],
          'Não informado'
        ),
        annualRevenue: getField(['annualRevenue', 'revenue'], 'Não informado'),
        operatingCountries: getField(
          ['operatingCountries', 'market'],
          'Não informado'
        ),
        companyWebsite: getField(['companyWebsite', 'website']),
      },

      mainExperience: getField(['mainExperience', 'background']),

      experienceYears:
        Number(getField(['experienceYears', 'yearsOfExperience'], 0)) || 0,

      hasFailedCompany: getField(['hasFailedCompany', 'failedCompany'], 'Não'),

      hasOtherBusinesses: getField(
        ['hasOtherBusinesses', 'otherBusinesses'],
        'Não'
      ),

      mainResult: getField(['biggestResult', 'mainResult', 'achievement']),

      mainChallenge: getField(['biggestDesafio', 'mainChallenge', 'challenge']),

      maturityDiagnostic: {
        strategy: Number(maturityDiagnostic.strategy) || 3,
        marketing: Number(maturityDiagnostic.marketing) || 3,
        sales: Number(maturityDiagnostic.sales) || 3,
        leadership: Number(maturityDiagnostic.leadership) || 3,
        finance: Number(maturityDiagnostic.finance) || 3,
        technology: Number(maturityDiagnostic.technology) || 3,
        peopleManagement: Number(maturityDiagnostic.peopleManagement) || 3,
        fundraising: Number(maturityDiagnostic.fundraising) || 3,
        processes: Number(maturityDiagnostic.processes) || 3,
        ai: Number(maturityDiagnostic.ai) || 3,
      },

      objectives: safeArray(getField('objectives')),

      whereIn12Months: getField([
        'objective',
        'whereIn12Months',
        'vision12Months',
      ]),

      mentorshipThemes: safeArray(
        getField(['wantedMentorshipAreas', 'mentorshipThemes', 'themes'])
      ),

      singleProblem90Days: getField([
        'singleProblem90Days',
        'mainProblem90Days',
        'biggestDesafio',
      ]),

      learningPreference: getField(['learningPreference', 'learningStyle']),

      mentorStylePreference: getField([
        'mentorStylePreference',
        'mentorStyle',
      ]),

      desiredFrequency: getField(['desiredFrequency', 'frequency']),
    };
  });

  const mentoradoProfileAny = currentUser?.mentoradoProfile as any;

  return (
    <ListaMentoradosClient
      mentoradosIniciais={mentoradosFormatados as any}
      user={{
        name:
          currentUser?.mentorProfile?.professionalName ||
          currentUser?.name ||
          'Usuário',
        email: currentUser?.email || '',
        avatarUrl:
          currentUser?.mentorProfile?.avatarUrl ||
          mentoradoProfileAny?.avatarUrl ||
          mentoradoProfileAny?.imageUrl ||
          mentoradoProfileAny?.avatar ||
          mentoradoProfileAny?.foto ||
          mentoradoProfileAny?.photo ||
          '',
        role: currentUser?.role || '',
      }}
    />
  );
}