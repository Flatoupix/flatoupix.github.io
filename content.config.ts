import { defineCollection, defineContentConfig, z } from '@nuxt/content'

/** Statuts explicites d'un projet, du plus précoce au plus avancé. */
export const projectStatuses = [
  'concept',
  'prototype',
  'mvp',
  'in-development',
  'playable',
  'released',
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
        visibility: z.enum(['public', 'private']),
        featured: z.boolean().default(false),
        order: z.number().default(100),
        specimen: z.string().optional(),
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
