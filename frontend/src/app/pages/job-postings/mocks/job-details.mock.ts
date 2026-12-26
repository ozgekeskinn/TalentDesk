import type { JobFormValue } from "../models/job-form-value.type";

export const JOB_DETAILS_MOCK: Record<number, JobFormValue> = {
  // TD-1048 — Senior Product Designer
  1: {
    jobTitle: "Senior Product Designer",
    department: "Design",
    employmentType: "Full-time",
    workModel: "Hybrid",
    experienceLevel: "Senior Level",
    location: "Istanbul, Türkiye",

    description:
      "We are looking for a Senior Product Designer to create intuitive and engaging digital experiences.",

    responsibilities:
      "Design user interfaces, create prototypes, collaborate with product and engineering teams, and improve user experiences.",

    requirements:
      "Experience in product design, strong UX/UI skills, proficiency in Figma, and knowledge of design systems.",

    requiredSkills: ["Figma", "UI/UX Design", "Prototyping"],

    currency: "USD",
    payPeriod: "yearly",
    minimumSalary: 90000,
    maximumSalary: 130000,
    benefits: "Health insurance, flexible working hours, paid time off.",
    showPayRange: true,

    hiringLead: "",
    applicationDeadline: "2027-03-31",
    showOnCareersPage: true,
  },

  // TD-1047 — Staff Software Engineer
  2: {
    jobTitle: "Staff Software Engineer",
    department: "Engineering",
    employmentType: "Full-time",
    workModel: "Remote",
    experienceLevel: "Lead",
    location: "Remote",

    description:
      "We are seeking a Staff Software Engineer to lead technical initiatives and build scalable software systems.",

    responsibilities:
      "Design system architectures, mentor engineers, review technical decisions, and collaborate across teams.",

    requirements:
      "Strong software engineering background, distributed systems experience, and expertise in backend development.",

    requiredSkills: ["TypeScript", "Node.js", "PostgreSQL", "System Design"],

    currency: "USD",
    payPeriod: "yearly",
    minimumSalary: 140000,
    maximumSalary: 190000,
    benefits: "Remote work allowance, health insurance, learning budget.",
    showPayRange: true,

    hiringLead: "",
    applicationDeadline: "2027-04-15",
    showOnCareersPage: true,
  },

  // TD-1046 — Growth Marketing Lead
  3: {
    jobTitle: "Growth Marketing Lead",
    department: "Marketing",
    employmentType: "Full-time",
    workModel: "Hybrid",
    experienceLevel: "Lead",
    location: "Istanbul, Türkiye",

    description:
      "We are looking for a Growth Marketing Lead to develop and execute data-driven growth strategies.",

    responsibilities:
      "Plan growth campaigns, analyze acquisition metrics, optimize conversion funnels, and coordinate marketing initiatives.",

    requirements:
      "Experience in growth marketing, analytics, experimentation, and performance marketing.",

    requiredSkills: [
      "Google Analytics",
      "SEO",
      "A/B Testing",
      "Growth Strategy",
    ],

    currency: "USD",
    payPeriod: "yearly",
    minimumSalary: null,
    maximumSalary: null,
    benefits: "",
    showPayRange: false,

    hiringLead: "",
    applicationDeadline: "",
    showOnCareersPage: false,
  },
};
