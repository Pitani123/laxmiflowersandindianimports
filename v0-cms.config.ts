import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    rentals: defineCollection({
      label: 'Rentals',
      body: false,
      titleField: 'name',
      schema: z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        description: fields.markdown(),
        image: fields.image(),
        priceInCents: z.number().int().nonnegative(),
        isActive: z.boolean(),
        sortOrder: z.number().int().optional(),
        createdAt: fields.date(),
        updatedAt: fields.date(),
        status: z.enum(['draft', 'published']),
      }),
    }),
  },
})
