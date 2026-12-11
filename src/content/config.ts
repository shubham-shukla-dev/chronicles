import { defineCollection, z } from 'astro:content';

const architectureNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  layer: z.enum(['Client', 'Gateway', 'Core', 'Data', 'External']),
  role: z.string(),
  tech: z.array(z.string()).default([]),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});

const architectureEdgeSchema = z.object({
  from: z.string(),
  to: z.string(),
  label: z.string(),
});

const workflowStepSchema = z.object({
  step: z.number(),
  title: z.string(),
  actor: z.string(),
  input: z.string(),
  output: z.string(),
  detail: z.string(),
  metric: z.string().optional(),
  intensity: z.number().min(10).max(100).default(60),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    track: z.enum(['Personal', 'Organization']).default('Personal'),
    organization: z.string().optional(),
    awardBadge: z.string().optional(),
    awardSlug: z.string().optional(),
    category: z.enum([
      'Full-Stack',
      'Algorithms & Math',
      'Microservice / API',
      'Systems',
      'Web Platform',
      'Other',
    ]),
    year: z.number(),
    timeline: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    startMonth: z.number().min(1).max(12).optional(),
    endMonth: z.number().min(1).max(12).optional(),
    medium: z.string(),
    dimensions: z.string().optional(),
    role: z.string().default('Creator & Developer'),
    summary: z.string().max(260),
    highlights: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    tags: z.array(z.string()).default([]),
    githubUrl: z.string().url().optional(),
    githubLabel: z.string().optional(),
    secondaryGithubUrl: z.string().url().optional(),
    secondaryGithubLabel: z.string().optional(),
    externalUrl: z.string().url().optional(),
    companionSlug: z.string().optional(),
    companionLabel: z.string().optional(),
    architecture: z
      .object({
        overview: z.string(),
        nodes: z.array(architectureNodeSchema),
        edges: z.array(architectureEdgeSchema),
      })
      .optional(),
    workflow: z
      .object({
        overview: z.string(),
        steps: z.array(workflowStepSchema),
      })
      .optional(),
  }),
});

const hobbyMetricSchema = z.object({
  axis: z.string(),
  score: z.number().min(0).max(100),
  note: z.string(),
});

const hobbyPhaseSchema = z.object({
  step: z.number(),
  phase: z.string(),
  duration: z.string(),
  focus: z.string(),
  energy: z.number().min(10).max(100),
});

const hobbies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(['Analytical', 'Outdoors', 'Endurance', 'Flow & Rhythm']).default('Outdoors'),
    roleOrPosition: z.string().optional(),
    level: z.string(),
    yearsActive: z.string(),
    summary: z.string().max(240),
    cadence: z.string().default('4 sessions / week'),
    medalsOrHonors: z.array(z.string()).default([]),
    gear: z.array(z.string()).default([]),
    imageName: z.string().optional(),
    order: z.number().default(99),
    radarMetrics: z.array(hobbyMetricSchema).default([]),
    sessionCycle: z.array(hobbyPhaseSchema).default([]),
  }),
});

const courseNodeSchema = z.object({
  code: z.string(),
  title: z.string(),
  stage: z.enum(['Foundation', 'Core CS', 'Specialization', 'Capstone']),
  credits: z.number().default(4),
  outcome: z.string(),
});

const focusSplitSchema = z.object({
  label: z.string(),
  percent: z.number().min(1).max(100),
});

const education = defineCollection({
  type: 'content',
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    field: z.string().optional(),
    startYear: z.number(),
    endYear: z.union([z.number(), z.literal('Present')]),
    timeline: z.string().optional(),
    location: z.string(),
    summary: z.string().max(260),
    gpaOrHonors: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    coursework: z.array(z.string()).default([]),
    imageName: z.string().optional(),
    order: z.number().default(99),
    curriculumNodes: z.array(courseNodeSchema).default([]),
    focusDistribution: z.array(focusSplitSchema).default([]),
  }),
});

const achievementStageSchema = z.object({
  stage: z.string(),
  countLabel: z.string(),
  ratio: z.number().min(5).max(100),
  detail: z.string(),
});

const achievementPillarSchema = z.object({
  label: z.string(),
  score: z.number().min(0).max(100),
  note: z.string(),
});

const achievements = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    date: z.string(),
    category: z.enum([
      'Engineering',
      'Competitive Programming',
      'Academic',
      'Art',
      'Sports',
      'Community',
    ]),
    description: z.string(),
    impactSummary: z.string().optional(),
    recognitionQuote: z.string().optional(),
    credentialUrl: z.string().url().optional(),
    credentialLabel: z.string().optional(),
    relatedProjectSlug: z.string().optional(),
    imageName: z.string().optional(),
    order: z.number().default(99),
    selectionFunnel: z.array(achievementStageSchema).default([]),
    evaluationPillars: z.array(achievementPillarSchema).default([]),
  }),
});

const skills = defineCollection({
  type: 'data',
  schema: z.object({
    groups: z.array(
      z.object({
        category: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            level: z.enum(['Core', 'Proficient', 'Familiar']).optional(),
            years: z.number().optional(),
          })
        ),
      })
    ),
  }),
});

export const collections = {
  projects,
  hobbies,
  education,
  achievements,
  skills,
};
