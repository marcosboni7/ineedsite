/*
  Warnings:

  - Added the required column `role` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('MENTOR', 'MENTORADO');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "UserRole" NOT NULL;

-- CreateTable
CREATE TABLE "MentorProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "avatarUrl" TEXT,
    "professionalName" TEXT,
    "whatsapp" TEXT NOT NULL,
    "city" TEXT,
    "country" TEXT,
    "languages" TEXT,
    "linkedin" TEXT,
    "instagram" TEXT,
    "website" TEXT,
    "bio" TEXT,
    "mission" TEXT,
    "videoUrl" TEXT,
    "pitchReason" TEXT,
    "currentRole" TEXT,
    "currentCompany" TEXT,
    "experienceTime" TEXT,
    "hasFoundedCompanies" TEXT DEFAULT 'Não',
    "foundedCompaniesCount" INTEGER DEFAULT 0,
    "hasSoldCompanies" TEXT DEFAULT 'Não',
    "hasRaisedInvestment" TEXT DEFAULT 'Não',
    "hasLedTeams" TEXT DEFAULT 'Não',
    "ledPeopleCount" INTEGER DEFAULT 0,
    "specialties" TEXT[],
    "otherSpecialties" TEXT,
    "mainResults" TEXT,
    "mentorshipYears" INTEGER NOT NULL DEFAULT 0,
    "mentoredPeopleCount" TEXT DEFAULT '0-10',
    "mentoredCompaniesCount" INTEGER NOT NULL DEFAULT 0,
    "hasIncubatorHistory" TEXT DEFAULT 'Não',
    "incubatorsList" TEXT,
    "mentorshipStyles" TEXT[],
    "workPreference" TEXT,
    "idealFrequency" TEXT,
    "format" TEXT,
    "businessStage" TEXT[],
    "idealRevenue" TEXT,
    "availableHoursPerMonth" INTEGER NOT NULL DEFAULT 0,
    "simultaneousMentorees" INTEGER NOT NULL DEFAULT 0,
    "timezone" TEXT DEFAULT 'GMT-3',
    "publishedBooks" TEXT,
    "certifications" TEXT,
    "talks" TEXT,
    "eventsParticipation" TEXT,
    "teachingInstitutions" TEXT,
    "mediaAppearances" TEXT,
    "nonNegotiableValues" TEXT,
    "legacy" TEXT,
    "successCases" JSONB,
    "matchScores" JSONB,
    "mostImportantQuestion" TEXT,
    "mentorshipType" TEXT DEFAULT 'Gratuita',
    "calendarLink" TEXT,
    "urgentMentorshipLink" TEXT,
    "acceptedTerms" BOOLEAN NOT NULL DEFAULT false,
    "acceptedLgpd" BOOLEAN NOT NULL DEFAULT false,
    "acceptedImageUse" BOOLEAN NOT NULL DEFAULT false,
    "acceptedMarketing" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "MentorProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MentoradoProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "objective" TEXT,

    CONSTRAINT "MentoradoProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MentorProfile_userId_key" ON "MentorProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "MentoradoProfile_userId_key" ON "MentoradoProfile"("userId");

-- AddForeignKey
ALTER TABLE "MentorProfile" ADD CONSTRAINT "MentorProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MentoradoProfile" ADD CONSTRAINT "MentoradoProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
