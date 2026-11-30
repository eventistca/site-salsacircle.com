import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

// Each post is a folder: src/content/blog/<slug>/index.md, with its images beside it.
// This is the layout the content editor (public/admin/config.yml) writes.
const blog = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      cover: image(),
      cover_alt: z.string(),
      draft: z.boolean().default(false),
    }),
})

export const collections = { blog }

