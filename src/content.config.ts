import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(3),
    summary: z.string().min(20),
    status: z.enum(["planned", "design-only", "simulated", "live-lab"]),
    priority: z.enum(["core", "complementary", "stretch"]),
    tracks: z.array(z.string()).min(1),
    technologies: z.array(z.string()).min(1),
    featured: z.boolean().default(false),
    updated: z.coerce.date(),
  }),
});

export const collections = { projects };
