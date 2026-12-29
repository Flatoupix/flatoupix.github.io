import { defineCollection, defineContentConfig, z } from '@nuxt/content'

/** Statuts explicites d'un projet, du plus précoce au plus avancé. */
export const projectStatuses = [
  'concept',
  'prototype',
  'mvp',
  'in-development',
  'playable',
  'released',
  'finished',
  'archived',
] as const

/** Modes de contribution : jamais de code IA présenté comme écrit à la main. */
export const contributionModes = [
  'personal-code',
  'visual-design',
  'ai-assisted',
  'agent-delegated',
  'product-design',
  'open-source',
  'unknown',
] as const

export const projectDomains = ['game', 'product', 'agentic', 'tooling', 'engineering'] as const

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        tagline: z.string(),
        year: z.number().int(),
        status: z.enum(projectStatuses),
        domains: z.array(z.enum(projectDomains)).min(1),
        tech: z.array(z.string()).default([]),
        contribution: z.array(z.enum(contributionModes)).min(1),
        /** Ce que Pierre a fait lui-même. */
        humanRole: z.string(),
        /** Ce que l'IA a fait, ou "Non documenté". */
        aiRole: z.string(),
        /** Vrai tant que Pierre n'a pas confirmé sa contribution. */
        contributionToConfirm: z.boolean().default(false),
        /** Lien GitHub : uniquement pour un repository public. */
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
        /** Chemin d'une version jouable servie par ce domaine : ouvre /jouer/<slug>. */
        play: z.string().regex(/^\/[\w/-]+\/$/).optional(),
        /** Commandes, affichées au-dessus du jeu. */
        controls: z.string().optional(),
        /** Pour un jeu sans version web : comment y jouer, ou pourquoi ce n'est pas possible. */
        playNote: z.string().optional(),
        visibility: z.enum(['public', 'private']),
        featured: z.boolean().default(false),
        order: z.number().default(100),
        specimen: z.string().optional(),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
      }),
    }),
    cv: defineCollection({
      type: 'data',
      source: 'cv/cv.yml',
      schema: z.object({
        headline: z.string(),
        subheadline: z.string(),
        region: z.string(),
        summary: z.string(),
        focus: z.array(z.string()),
        skills: z.array(z.string()),
        /** Savoir-faire groupés, avec leurs outils et l'endroit où ils ont servi. */
        expertise: z.array(z.object({
          name: z.string(),
          summary: z.string(),
          tools: z.array(z.string()).default([]),
          where: z.string(),
        })),
        experience: z.array(z.object({
          company: z.string(),
          location: z.string().optional(),
          roles: z.array(z.object({
            title: z.string(),
            subtitle: z.string().optional(),
            /** AAAA-MM */
            start: z.string().regex(/^\d{4}-\d{2}$/),
            /** AAAA-MM ; absent = poste actuel */
            end: z.string().regex(/^\d{4}-\d{2}$/).optional(),
            description: z.string().optional(),
            highlights: z.array(z.string()).default([]),
            stack: z.array(z.string()).default([]),
          })),
        })),
        education: z.array(z.object({
          school: z.string(),
          title: z.string(),
          period: z.string(),
          details: z.array(z.string()).default([]),
        })),
        languages: z.array(z.object({ name: z.string(), level: z.string() })),
        certifications: z.array(z.string()).default([]),
      }),
    }),
    pages: defineCollection({
      type: 'page',
      source: 'pages/*.md',
      schema: z.object({
        title: z.string(),
        eyebrow: z.string(),
        lead: z.string(),
      }),
    }),
  },
})
