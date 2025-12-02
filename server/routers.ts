import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { getCategories, getPublishedArticles, getArticlesByCategory, getArticleBySlug, getArticleById, getArticleComments, getArticleLikesCount, getUserLike } from "./db";
import { z } from "zod";
import { articles, comments, likes } from "../drizzle/schema";
import { getDb } from "./db";
import { eq, desc } from "drizzle-orm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Categories router
  categories: router({
    list: publicProcedure.query(() => getCategories()),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getCategories()),
  }),

  // Articles router
  articles: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().optional(), categoryId: z.number().optional() }).optional())
      .query(async ({ input }) => {
        if (input?.categoryId) {
          return getArticlesByCategory(input.categoryId, input?.limit || 10);
        }
        return getPublishedArticles(input?.limit || 10);
      }),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getArticleBySlug(input.slug)),
    byId: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getArticleById(input.id)),
  }),

  // Comments router
  comments: router({
    byArticle: publicProcedure
      .input(z.object({ articleId: z.number() }))
      .query(({ input }) => getArticleComments(input.articleId)),
    add: protectedProcedure
      .input(z.object({ articleId: z.number(), content: z.string().min(1) }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const result = await db.insert(comments).values({
          articleId: input.articleId,
          userId: ctx.user.id,
          content: input.content,
          approved: 0,
        });
        return { success: true };
      }),
  }),

  // Likes router
  likes: router({
    count: publicProcedure
      .input(z.object({ articleId: z.number() }))
      .query(({ input }) => getArticleLikesCount(input.articleId)),
    toggle: protectedProcedure
      .input(z.object({ articleId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const existing = await getUserLike(input.articleId, ctx.user.id);
        if (existing) {
          await db.delete(likes).where(eq(likes.id, existing.id));
          return { liked: false };
        } else {
          await db.insert(likes).values({
            articleId: input.articleId,
            userId: ctx.user.id,
          });
          return { liked: true };
        }
      }),
    isLiked: protectedProcedure
      .input(z.object({ articleId: z.number() }))
      .query(({ input, ctx }) => getUserLike(input.articleId, ctx.user.id)),
  }),
});

export type AppRouter = typeof appRouter;
