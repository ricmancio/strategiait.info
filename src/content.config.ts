import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const episodes = defineCollection({
  loader: file('src/content/episodes/episodes.json'),
  schema: z.object({
    order: z.number(),
    spreakerId: z.number().optional(),
    title: z.string(),
    url: z.string().url().optional(),
    length: z.number().optional(),
    keywords: z.string(),
    audioFile: z.string().optional(),
    special: z.boolean().optional(),
    youtubeId: z.string().optional(),
    category: z.string().optional(),
  }),
});

const companies = defineCollection({
  loader: file('src/content/companies/companies.json'),
  schema: z.object({
    name: z.string(),
    url: z.string().url(),
    episodeUrl: z.string().url(),
  }),
});

const books = defineCollection({
  loader: file('src/content/books/books.json'),
  schema: z.object({
    name: z.string(),
    url: z.string().url(),
    episodeUrl: z.string().url(),
  }),
});

const interviews = defineCollection({
  loader: file('src/content/interviews/interviews.json'),
  schema: z.object({
    title: z.string(),
    type: z.enum(['youtube', 'spreaker']),
    embedId: z.string(),
    coverUrl: z.string().optional(),
  }),
});

export const collections = { episodes, companies, books, interviews };
