import * as z from "zod";

const RepoGithubDataSchema = z.object({
  name: z.string().nonempty(),
  updated_at: z.string().nonempty(),
  language: z.string().nonempty(),
});

export const RepoSchema = z.object({
  name: z.string().nonempty(),
  link: z.string().nonempty().nullable(),
  tier: z.enum(["S", "A"]),
  description: z.string().nonempty().max(200, {
    error: "Description should be short. It is displayed in a card.",
  }),
  technologies: z.array(z.string().nonempty()),
  preAi: z.boolean().optional(),
  img: z.union([z.string(), z.null()]),
  imageKind: z.enum(["mark", "monogram", "render"]).optional(),
  imageAccent: z
    .string()
    .regex(/^#[0-9a-f]{6}$/i)
    .optional(),
  story: z
    .object({
      context: z.string().nonempty(),
      headline: z.string().nonempty(),
      contribution: z.string().nonempty(),
      purpose: z.string().nonempty(),
    })
    .optional(),
  githubData: RepoGithubDataSchema.optional(),
});

export const ReposSchema = z.array(RepoSchema);

export const ReposJsonParser = z
  .string()
  .transform((str, ctx) => {
    try {
      return JSON.parse(str);
      // biome-ignore lint/suspicious/noExplicitAny: simple error
    } catch (e: any) {
      ctx.addIssue({
        code: "custom",
        message: `Invalid JSON format: ${e.message}`,
      });
    }
  })
  .pipe(ReposSchema);

export type Repo = z.infer<typeof RepoSchema>;
