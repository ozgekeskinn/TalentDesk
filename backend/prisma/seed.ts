import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;
const seedPassword = process.env.SEED_PASSWORD;

if (!connectionString || !seedPassword) {
  throw new Error("DATABASE_URL ve SEED_PASSWORD tanımlanmalıdır.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash(seedPassword!, 12);

  // 1. Organizations
  const atlas = await prisma.organization.upsert({
    where: { id: "11111111-1111-4111-8111-111111111111" },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      name: "Atlas Tech",
    },
  });

  const nova = await prisma.organization.upsert({
    where: { id: "22222222-2222-4222-8222-222222222222" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222222",
      name: "Nova Software",
    },
  });

  // 2. Users
  const olivia = await prisma.user.upsert({
    where: { email: "olivia@atlas.example" },
    update: {},
    create: {
      name: "Olivia Bennett",
      email: "olivia@atlas.example",
      passwordHash,
    },
  });

  const james = await prisma.user.upsert({
    where: { email: "james@atlas.example" },
    update: {},
    create: {
      name: "James Wilson",
      email: "james@atlas.example",
      passwordHash,
    },
  });

  const ece = await prisma.user.upsert({
    where: { email: "ece@nova.example" },
    update: {},
    create: {
      name: "Ece Yılmaz",
      email: "ece@nova.example",
      passwordHash,
    },
  });

  // 3. Memberships
  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: olivia.id,
        organizationId: atlas.id,
      },
    },
    update: {},
    create: {
      userId: olivia.id,
      organizationId: atlas.id,
      role: "ADMIN",
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: james.id,
        organizationId: atlas.id,
      },
    },
    update: {},
    create: {
      userId: james.id,
      organizationId: atlas.id,
      role: "RECRUITER",
    },
  });

  await prisma.membership.upsert({
    where: {
      userId_organizationId: {
        userId: ece.id,
        organizationId: nova.id,
      },
    },
    update: {},
    create: {
      userId: ece.id,
      organizationId: nova.id,
      role: "ADMIN",
    },
  });

  // 4. Jobs
  const atlasBackend = await prisma.job.upsert({
    where: {
      id: "11111111-1111-4111-8111-111111111111",
    },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      organizationId: atlas.id,
      title: "Backend Developer",
      description: "Develop and maintain REST APIs.",
      department: "Engineering",
      status: "ACTIVE",
      location: "Istanbul",
      employmentType: "FULL_TIME",
      workModel: "HYBRID",
      experienceLevel: "MID_LEVEL",
      requiredSkills: ["Node.js", "TypeScript", "PostgreSQL"],
    },
  });

  const atlasFrontend = await prisma.job.upsert({
    where: { id: "33333333-3333-4333-8333-333333333333" },
    update: {},
    create: {
      id: "33333333-3333-4333-8333-333333333333",
      organizationId: atlas.id,
      title: "Frontend Developer",
      description: "Develop and maintain web applications.",
      department: "Engineering",
      status: "ACTIVE",
      location: "Istanbul",
      employmentType: "FULL_TIME",
      workModel: "HYBRID",
      experienceLevel: "MID_LEVEL",
      requiredSkills: ["React", "TypeScript", "CSS"],
    },
  });

  const atlasQA = await prisma.job.upsert({
    where: { id: "44444444-4444-4444-8444-444444444444" },
    update: {},
    create: {
      id: "44444444-4444-4444-8444-444444444444",
      organizationId: atlas.id,
      title: "QA Engineer",
      description: "Test and ensure the quality of software products.",
      department: "Engineering",
      status: "ACTIVE",
      location: "Istanbul",
      employmentType: "FULL_TIME",
      workModel: "HYBRID",
      experienceLevel: "MID_LEVEL",
      requiredSkills: ["Selenium", "TestNG", "Java"],
    },
  });

  const novaSoftwareEngineer = await prisma.job.upsert({
    where: { id: "22222222-2222-4222-8222-222222222222" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222222",
      organizationId: nova.id,
      title: "Software Engineer",
      description: "Develop and maintain software applications.",
      department: "Engineering",
      status: "ACTIVE",
      location: "Ankara",
      employmentType: "FULL_TIME",
      workModel: "REMOTE",
      experienceLevel: "MID_LEVEL",
      requiredSkills: ["Java", "Spring Boot", "MySQL"],
    },
  });

  const novaDataAnalyst = await prisma.job.upsert({
    where: { id: "22222222-2222-4222-8222-222222222223" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222223",
      organizationId: nova.id,
      title: "Data Analyst",
      description: "Analyze and interpret complex data sets.",
      department: "Data Science",
      status: "ACTIVE",
      location: "Ankara",
      employmentType: "FULL_TIME",
      workModel: "REMOTE",
      experienceLevel: "MID_LEVEL",
      requiredSkills: ["SQL", "Python", "Tableau"],
    },
  });

  // 5. Candidates
  const amara = await prisma.candidate.upsert({
    where: {
      organizationId_email: {
        organizationId: atlas.id,
        email: "amara@example.com",
      },
    },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      organizationId: atlas.id,
      name: "Amara Okafor",
      email: "amara@example.com",
      phone: "+90 555 123 4567",
      resumePath: "https://example.com/resumes/amara_okafor.pdf",

      skills: ["Node.js", "TypeScript", "PostgreSQL"],
    },
  });

  const liam = await prisma.candidate.upsert({
    where: {
      organizationId_email: {
        organizationId: atlas.id,
        email: "liam@example.com",
      },
    },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111112",
      organizationId: atlas.id,
      name: "Liam Smith",
      email: "liam@example.com",
      phone: "+90 555 987 6543",
      resumePath: "https://example.com/resumes/liam_smith.pdf",
      skills: ["React", "TypeScript", "CSS"],
    },
  });

  const elif = await prisma.candidate.upsert({
    where: {
      organizationId_email: {
        organizationId: atlas.id,
        email: "elif@example.com",
      },
    },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222224",
      organizationId: atlas.id,
      name: "Elif Yılmaz",
      email: "elif@example.com",
      phone: "+90 555 123 4567",
      resumePath: "https://example.com/resumes/elif_yilmaz.pdf",
      skills: ["Python", "Pandas", "NumPy"],
    },
  });

  const ethan = await prisma.candidate.upsert({
    where: {
      organizationId_email: {
        organizationId: nova.id,
        email: "ethan@example.com",
      },
    },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222225",
      organizationId: nova.id,
      name: "Ethan Brown",
      email: "ethan@example.com",
      phone: "+90 555 987 6543",
      resumePath: "https://example.com/resumes/ethan_brown.pdf",
      skills: ["Java", "Spring Boot", "MySQL"],
    },
  });

  const maya = await prisma.candidate.upsert({
    where: {
      organizationId_email: {
        organizationId: nova.id,
        email: "maya@example.com",
      },
    },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222226",
      organizationId: nova.id,
      name: "Maya Johnson",
      email: "maya@example.com",
      phone: "+90 555 111 1111",
      resumePath: "https://example.com/resumes/maya_johnson.pdf",
      skills: ["JavaScript", "React", "Node.js"],
    },
  });

  // 6. Applications
  const amaraApplication = await prisma.application.upsert({
    where: {
      candidateId_jobId: {
        candidateId: amara.id,
        jobId: atlasBackend.id,
      },
    },
    update: {
      createdAt: new Date("2026-12-20T09:00:00+03:00"),
    },
    create: {
      organizationId: atlas.id,
      candidateId: amara.id,
      jobId: atlasBackend.id,
      stage: "INTERVIEW",
      createdAt: new Date("2026-12-20T09:00:00+03:00"),
    },
  });

  const liamFrontendApplication = await prisma.application.upsert({
    where: {
      candidateId_jobId: {
        candidateId: liam.id,
        jobId: atlasFrontend.id,
      },
    },
    update: {
      createdAt: new Date("2026-12-20T09:00:00+03:00"),
    },
    create: {
      organizationId: atlas.id,
      candidateId: liam.id,
      jobId: atlasFrontend.id,
      stage: "SCREENING",
      createdAt: new Date("2026-12-20T09:00:00+03:00"),
    },
  });

  const liamBackendApplication = await prisma.application.upsert({
    where: {
      candidateId_jobId: {
        candidateId: liam.id,
        jobId: atlasBackend.id,
      },
    },
    update: {},
    create: {
      organizationId: atlas.id,
      candidateId: liam.id,
      jobId: atlasBackend.id,
      stage: "APPLIED",
    },
  });

  const elifApplication = await prisma.application.upsert({
    where: {
      candidateId_jobId: {
        candidateId: elif.id,
        jobId: atlasQA.id,
      },
    },
    update: {},
    create: {
      organizationId: atlas.id,
      candidateId: elif.id,
      jobId: atlasQA.id,
      stage: "APPLIED",
    },
  });

  const ethanApplication = await prisma.application.upsert({
    where: {
      candidateId_jobId: {
        candidateId: ethan.id,
        jobId: novaSoftwareEngineer.id,
      },
    },
    update: {
      createdAt: new Date("2026-12-20T09:00:00+03:00"),
    },
    create: {
      organizationId: nova.id,
      candidateId: ethan.id,
      jobId: novaSoftwareEngineer.id,
      stage: "OFFER",
      createdAt: new Date("2026-12-20T09:00:00+03:00"),
    },
  });

  const mayaApplication = await prisma.application.upsert({
    where: {
      candidateId_jobId: {
        candidateId: maya.id,
        jobId: novaDataAnalyst.id,
      },
    },
    update: {},
    create: {
      organizationId: nova.id,
      candidateId: maya.id,
      jobId: novaDataAnalyst.id,
      stage: "APPLIED",
    },
  });

  // 7. Interviews
  await prisma.interview.upsert({
    where: { id: "70000000-0000-4000-8000-000000000001" },
    update: {},
    create: {
      id: "70000000-0000-4000-8000-000000000001",
      organizationId: atlas.id,
      applicationId: amaraApplication.id,
      interviewerId: james.id,
      scheduledAt: new Date("2027-01-05T10:00:00+03:00"),
      durationMinutes: 60,
      type: "TECHNICAL",
      mode: "VIDEO",
      status: "SCHEDULED",
      meetingUrl: "https://example.com/meet/amara",
      notes: "Backend technical assessment",
    },
  });

  await prisma.interview.upsert({
    where: { id: "70000000-0000-4000-8000-000000000002" },
    update: {},
    create: {
      id: "70000000-0000-4000-8000-000000000002",
      organizationId: atlas.id,
      applicationId: liamFrontendApplication.id,
      interviewerId: olivia.id,
      scheduledAt: new Date("2027-01-05T14:00:00+03:00"),
      durationMinutes: 30,
      type: "HR",
      mode: "VIDEO",
      status: "SCHEDULED",
      meetingUrl: "https://example.com/meet/liam",
      notes: "Initial HR screening",
    },
  });

  await prisma.interview.upsert({
    where: { id: "70000000-0000-4000-8000-000000000003" },
    update: {},
    create: {
      id: "70000000-0000-4000-8000-000000000003",
      organizationId: nova.id,
      applicationId: ethanApplication.id,
      interviewerId: ece.id,
      scheduledAt: new Date("2026-12-30T11:00:00+03:00"),
      durationMinutes: 45,
      type: "FINAL",
      mode: "PHONE",
      status: "COMPLETED",
      notes: "Final interview completed",
    },
  });

  // 8. Notes
  await prisma.note.upsert({
    where: { id: "80000000-0000-4000-8000-000000000001" },
    update: {},
    create: {
      id: "80000000-0000-4000-8000-000000000001",
      organizationId: atlas.id,
      applicationId: amaraApplication.id,
      userId: james.id,
      content: "Strong Node.js and PostgreSQL experience.",
    },
  });

  await prisma.note.upsert({
    where: { id: "80000000-0000-4000-8000-000000000002" },
    update: {},
    create: {
      id: "80000000-0000-4000-8000-000000000002",
      organizationId: atlas.id,
      applicationId: liamFrontendApplication.id,
      userId: olivia.id,
      content: "Initial profile review completed.",
    },
  });

  await prisma.note.upsert({
    where: { id: "80000000-0000-4000-8000-000000000003" },
    update: {},
    create: {
      id: "80000000-0000-4000-8000-000000000003",
      organizationId: atlas.id,
      applicationId: elifApplication.id,
      userId: james.id,
      content: "Familiar with Selenium and automated testing.",
    },
  });

  await prisma.note.upsert({
    where: { id: "80000000-0000-4000-8000-000000000004" },
    update: {},
    create: {
      id: "80000000-0000-4000-8000-000000000004",
      organizationId: nova.id,
      applicationId: ethanApplication.id,
      userId: ece.id,
      content: "Final interview completed. Offer preparation in progress.",
    },
  });

  // 9. Stage Histories
  const historySeeds = [
    {
      id: "90000000-0000-4000-8000-000000000001",
      organizationId: atlas.id,
      applicationId: amaraApplication.id,
      changedBy: james.id,
      oldStage: "APPLIED",
      newStage: "SCREENING",
      createdAt: new Date("2026-12-22T10:00:00+03:00"),
    },
    {
      id: "90000000-0000-4000-8000-000000000002",
      organizationId: atlas.id,
      applicationId: amaraApplication.id,
      changedBy: james.id,
      oldStage: "SCREENING",
      newStage: "INTERVIEW",
      createdAt: new Date("2026-12-24T10:00:00+03:00"),
    },
    {
      id: "90000000-0000-4000-8000-000000000003",
      organizationId: atlas.id,
      applicationId: liamFrontendApplication.id,
      changedBy: olivia.id,
      oldStage: "APPLIED",
      newStage: "SCREENING",
      createdAt: new Date("2026-12-21T10:00:00+03:00"),
    },
    {
      id: "90000000-0000-4000-8000-000000000004",
      organizationId: nova.id,
      applicationId: ethanApplication.id,
      changedBy: ece.id,
      oldStage: "APPLIED",
      newStage: "SCREENING",
      createdAt: new Date("2026-12-21T10:00:00+03:00"),
    },
    {
      id: "90000000-0000-4000-8000-000000000005",
      organizationId: nova.id,
      applicationId: ethanApplication.id,
      changedBy: ece.id,
      oldStage: "SCREENING",
      newStage: "INTERVIEW",
      createdAt: new Date("2026-12-24T10:00:00+03:00"),
    },
    {
      id: "90000000-0000-4000-8000-000000000006",
      organizationId: nova.id,
      applicationId: ethanApplication.id,
      changedBy: ece.id,
      oldStage: "INTERVIEW",
      newStage: "OFFER",
      createdAt: new Date("2026-12-30T13:00:00+03:00"),
    },
  ] as const;

  for (const history of historySeeds) {
    await prisma.stageHistory.upsert({
      where: { id: history.id },
      update: {},
      create: history,
    });
  }

  // 10. Candidate Educations
  const educationSeeds = [
    {
      id: "a0000000-0000-4000-8000-000000000001",
      candidateId: amara.id,
      school: "University of Lagos",
      degree: "Bachelor's",
      fieldOfStudy: "Computer Engineering",
      startDate: new Date("2017-09-01"),
      endDate: new Date("2021-06-30"),
    },
    {
      id: "a0000000-0000-4000-8000-000000000002",
      candidateId: liam.id,
      school: "University of Manchester",
      degree: "Bachelor's",
      fieldOfStudy: "Computer Science",
      startDate: new Date("2018-09-01"),
      endDate: new Date("2022-06-30"),
    },
    {
      id: "a0000000-0000-4000-8000-000000000003",
      candidateId: elif.id,
      school: "Istanbul Technical University",
      degree: "Bachelor's",
      fieldOfStudy: "Computer Engineering",
      startDate: new Date("2019-09-01"),
      endDate: new Date("2023-06-30"),
    },
    {
      id: "a0000000-0000-4000-8000-000000000004",
      candidateId: ethan.id,
      school: "University of Toronto",
      degree: "Master's",
      fieldOfStudy: "Software Engineering",
      startDate: new Date("2018-09-01"),
      endDate: new Date("2020-06-30"),
    },
    {
      id: "a0000000-0000-4000-8000-000000000005",
      candidateId: maya.id,
      school: "Middle East Technical University",
      degree: "Bachelor's",
      fieldOfStudy: "Statistics",
      startDate: new Date("2018-09-01"),
      endDate: new Date("2022-06-30"),
    },
  ];

  for (const education of educationSeeds) {
    await prisma.candidateEducation.upsert({
      where: { id: education.id },
      update: {},
      create: education,
    });
  }

  // 11. Candidate Experiences
  const experienceSeeds = [
    {
      id: "b0000000-0000-4000-8000-000000000001",
      candidateId: amara.id,
      companyName: "CloudBridge",
      jobTitle: "Backend Developer",
      startDate: new Date("2021-07-01"),
      endDate: null,
      description: "Developed REST APIs using Node.js and PostgreSQL.",
    },
    {
      id: "b0000000-0000-4000-8000-000000000002",
      candidateId: liam.id,
      companyName: "WebCraft",
      jobTitle: "Frontend Developer",
      startDate: new Date("2022-08-01"),
      endDate: null,
      description: "Built responsive interfaces with React and TypeScript.",
    },
    {
      id: "b0000000-0000-4000-8000-000000000003",
      candidateId: elif.id,
      companyName: "TestLab",
      jobTitle: "QA Engineer",
      startDate: new Date("2023-07-01"),
      endDate: null,
      description: "Automated regression tests using Selenium and Java.",
    },
    {
      id: "b0000000-0000-4000-8000-000000000004",
      candidateId: ethan.id,
      companyName: "NovaCore Systems",
      jobTitle: "Software Engineer",
      startDate: new Date("2020-08-01"),
      endDate: new Date("2026-12-01"),
      description: "Developed microservices using Java and Spring Boot.",
    },
    {
      id: "b0000000-0000-4000-8000-000000000005",
      candidateId: maya.id,
      companyName: "DataVision",
      jobTitle: "Data Analyst",
      startDate: new Date("2022-09-01"),
      endDate: null,
      description: "Created dashboards and analyzed data using SQL and Python.",
    },
  ];

  for (const experience of experienceSeeds) {
    await prisma.candidateExperience.upsert({
      where: { id: experience.id },
      update: {},
      create: experience,
    });
  }

  // 12. AI Results
  await prisma.aiResult.upsert({
    where: { id: "c0000000-0000-4000-8000-000000000001" },
    update: {},
    create: {
      id: "c0000000-0000-4000-8000-000000000001",
      organizationId: atlas.id,
      applicationId: amaraApplication.id,
      resultType: "RESUME_SUMMARY",
      result: {
        summary: "Backend developer experienced in REST API development.",
        technicalSkills: ["Node.js", "TypeScript", "PostgreSQL"],
        experience: [
          {
            role: "Backend Developer",
            company: "CloudBridge",
          },
        ],
        education: [
          {
            degree: "Bachelor's",
            field: "Computer Engineering",
          },
        ],
        uncertainFields: [],
      },
    },
  });

  await prisma.aiResult.upsert({
    where: { id: "c0000000-0000-4000-8000-000000000002" },
    update: {},
    create: {
      id: "c0000000-0000-4000-8000-000000000002",
      organizationId: atlas.id,
      applicationId: liamFrontendApplication.id,
      resultType: "INTERVIEW_QUESTIONS",
      result: {
        questions: [
          {
            question: "What is the difference between let and const?",
            topic: "JavaScript",
            difficulty: "EASY",
            expectedAnswer: "let allows reassignment, while const does not.",
            evaluationCriteria: "Explains reassignment and block scope.",
          },
          {
            question: "What is a React component?",
            topic: "React",
            difficulty: "EASY",
            expectedAnswer: "A reusable unit of user interface.",
            evaluationCriteria: "Explains component reuse.",
          },
        ],
      },
    },
  });

  await prisma.aiResult.upsert({
    where: { id: "c0000000-0000-4000-8000-000000000003" },
    update: {},
    create: {
      id: "c0000000-0000-4000-8000-000000000003",
      organizationId: nova.id,
      applicationId: ethanApplication.id,
      resultType: "INTERVIEW_NOTES_SUMMARY",
      result: {
        summary:
          "The candidate explained microservice design and database transactions clearly.",
        topicsDiscussed: ["Microservices", "Java", "Database transactions"],
        uncertainFields: [],
      },
    },
  });
}

main()
  .catch((error: unknown) => {
    console.error("Seed başarısız:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
