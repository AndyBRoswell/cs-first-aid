/**
 * @file
 * @author AndyBRoswell
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Software"}`
 */

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { credit, CreditRole } from 'credit-roles';

// ANSI/NISO Z39.104-2022 (CRediT) — Unified Contribution Roles for Humans (`author` / `contributor`) and AI Tools (`AI usage`)
// Why these outer Zod schemas are handwritten instead of imported from an upstream package:
// 1. Standard & `credit-roles` scope:
//   - ANSI/NISO Z39.104-2022 only standardizes the 14 role terms and optional `lead` / `equal` / `supporting` degree qualifiers, not the surrounding `author` / `contributor` / `AI usage` structures in the YAML header.
//   - `credit-roles` provides plain JS validators rather than Zod schemas.
// 2. Ecosystem compatibility with Starlight:
//   - No `astro/zod`-based CRediT frontmatter package exists on npm.
//   - `myst-frontmatter` implements a `Contributor` validator using imperative `simple-validators` instead of Zod; wrapping it via `z.unknown().superRefine(...)` would erase field-level structure from `.astro/collections/docs.schema.json`.
//   - `myst-frontmatter` also assumes Western whitespace name splitting (unsuitable for CJK names and single-token handles) and omits CRediT degree qualifiers.
// 3. Multilingual & AI extensions:
//   - Official CRediT folds translation into `Writing – original draft`, so `Translation` is added here to distinguish translation on a multilingual site.
//   - `AI usage` reuses the same `role` vocabulary instead of a separate AI-only taxonomy that omits theoretical work such as `Formal analysis` (e.g. AI Usage Cards, https://ai-cards.org).
//   - AI remains excluded from `author` / `contributor` and from human-only governance roles (`Supervision`, `Project administration`, `Funding acquisition`).
// 4. Project ergonomics:
//   - Native `astro/zod` unions preserve full JSON Schema and TypeScript inference while remaining backward-compatible with shorthand string frontmatter (`author: AndyBRoswell`).
const non_empty_string = z.string().min(1);
const one_or_many = <T extends z.ZodType>(schema: T) => z.union([ schema, z.array(schema).nonempty() ]);
const non_empty_string_or_its_array = one_or_many(non_empty_string);

const HUMAN_ONLY_ROLES = new Set<CreditRole | 'Translation'>([
  CreditRole.Supervision,
  CreditRole.ProjectAdministration,
  CreditRole.FundingAcquisition,
]);

const human_role_schema = z
  .string()
  .transform((role) => (role.trim().toLowerCase() === 'translation' ? ('Translation' as const) : credit.normalize(role)))
  .refine((role) => role !== undefined, 'Invalid ANSI/NISO Z39.104-2022 CRediT role (or `Translation`)');

const AI_role_schema = human_role_schema.refine(
  (role) => !HUMAN_ONLY_ROLES.has(role),
  'Governance and accountability roles (Supervision, Project administration, Funding acquisition) are restricted to human contributors',
);

const role_field = <T extends z.ZodType>(role_schema: T) =>
  one_or_many(z.union([ role_schema, z.object({ role: role_schema, degree: z.enum([ 'lead', 'equal', 'supporting' ]) }) ]));

const common_contribution_fields = {
  scope: non_empty_string_or_its_array.optional(),
  note: non_empty_string.optional(),
};

const contributor_schema = one_or_many(z.union([
  non_empty_string,
  z.object({
    name: non_empty_string,
    role: role_field(human_role_schema).optional(),
    ORCID: non_empty_string.optional(),
    URL: z.url().optional(),
    ...common_contribution_fields,
  }),
]));

const AI_usage_schema = one_or_many(z.object({
  model: non_empty_string,
  client: non_empty_string.optional(),
  role: role_field(AI_role_schema),
  oversight: non_empty_string_or_its_array.optional(),
  ...common_contribution_fields,
}));

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        author: contributor_schema.optional(),
        contributor: contributor_schema.optional(),
        'AI usage': AI_usage_schema.optional(),
        tag: z.union([ non_empty_string, z.array(non_empty_string) ]).optional(),
      }),
    }),
  }),
};
