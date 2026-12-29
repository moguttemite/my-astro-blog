import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		publishedAt: z.coerce.date(),
		canonicalId: z.string(),
	}),
});

const blog_ja = defineCollection({
	loader: glob({ base: './src/content/blog_ja', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		publishedAt: z.coerce.date(),
		canonicalId: z.string(),
	}),
});

export const collections = { blog, blog_ja };
