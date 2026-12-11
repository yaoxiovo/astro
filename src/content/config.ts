import { defineCollection, z } from "astro:content";

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().default(""),
		lang: z.string().optional().default(""),
		pinned: z.boolean().optional().default(false),
		encrypted: z.boolean().optional().default(false),
		series: z.string().optional().default(""),
		related: z.array(z.string()).optional().default([]),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});

const assetsCollection = defineCollection({
	type: "data",
	schema: z.object({
		title: z.string().optional(),
		description: z.string().optional(),
	}),
});

const momentsCollection = defineCollection({
	schema: z.object({
		published: z.date(),
		author: z.string().optional(),
		avatar: z.string().optional(),
		images: z.array(z.string()).optional().default([]),
		videos: z.array(z.string()).optional().default([]),
		verifyType: z.enum(["blue", "yellow", "none"]).optional().default("none"),
		verifySubject: z.string().optional().default(""),
		source: z.string().optional(),
		pinned: z.boolean().optional().default(false),
		replyTo: z.string().optional(),
		capsule: z.date().optional(),
		location: z
			.object({
				name: z.string(),
				lat: z.number(),
				lng: z.number(),
			})
			.optional(),
	}),
});

const musicCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		artist: z.string(),
		/** 关联漫画的 slug，可同时属于多个漫画。 */
		comics: z.array(z.string()).default([]),
		songType: z.string().optional(),
		src: z.string(),
		cover: z.string().optional(),
		lrc: z.string().optional(),
		published: z.date(),
		author: z.string().optional(),
		avatar: z.string().optional(),
		verifyType: z.enum(["blue", "yellow", "none"]).optional().default("none"),
		verifySubject: z.string().optional().default(""),
		source: z.string().optional(),
		likes: z.number().optional().default(0),
		comments: z.number().optional().default(0),
	}),
});

const textbooksCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		subject: z.string(),
		grade: z.string().optional().default(""),
		chapter: z.string().optional().default(""),
		type: z.enum(["article", "image", "hybrid"]).optional().default("hybrid"),
		imageUrl: z.string().optional().default(""),
		imageAlt: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		description: z.string().optional().default(""),
		externalUrl: z.string().optional().default(""),
		published: z.date(),
		updated: z.date().optional(),
		order: z.number().optional().default(0),
		difficulty: z
			.enum(["beginner", "intermediate", "advanced"])
			.optional()
			.default("intermediate"),
		draft: z.boolean().optional().default(false),
		icon: z.string().optional().default(""),
	}),
});

const novelsCollection = defineCollection({
	schema: z.object({
		type: z.enum(["index", "chapter"]).default("chapter"),
		title: z.string(),
		description: z.string().optional().default(""),
		author: z.string().optional().default("瑶曦"),
		cover: z.string().optional().default(""),
		status: z.enum(["ongoing", "completed"]).optional().default("ongoing"),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().default("玄幻"),
		published: z.date(),
		updated: z.date().optional(),
		wordsCount: z.number().optional().default(0),
		order: z.number().optional().default(0),
		draft: z.boolean().optional().default(false),
		// Chapter-only fields
		chapterTitle: z.string().optional().default(""),
		chapterOrder: z.number().optional().default(0),
		novelSlug: z.string().optional().default(""),
	}),
});

const docsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		description: z.string().optional().default(""),
		category: z.string().optional().default("站点指南"),
		order: z.number().optional().default(0),
		icon: z
			.string()
			.optional()
			.default("material-symbols:description-outline-rounded"),
		published: z.date(),
		updated: z.date().optional(),
		tags: z.array(z.string()).optional().default([]),
		draft: z.boolean().optional().default(false),
	}),
});

export const collections: {
	posts: ReturnType<typeof defineCollection>;
	assets: ReturnType<typeof defineCollection>;
	moments: ReturnType<typeof defineCollection>;
	music: ReturnType<typeof defineCollection>;
	textbooks: ReturnType<typeof defineCollection>;
	novels: ReturnType<typeof defineCollection>;
	docs: ReturnType<typeof defineCollection>;
} = {
	posts: postsCollection,
	assets: assetsCollection,
	moments: momentsCollection,
	music: musicCollection,
	textbooks: textbooksCollection,
	novels: novelsCollection,
	docs: docsCollection,
};
