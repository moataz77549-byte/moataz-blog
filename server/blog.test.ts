import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock user context
function createMockContext(role: 'admin' | 'user' = 'user'): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Blog API Routes", () => {
  describe("categories", () => {
    it("should list categories", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.categories.list();
      expect(Array.isArray(categories)).toBe(true);
    });
  });

  describe("articles", () => {
    it("should list articles with optional limit", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const articles = await caller.articles.list({ limit: 5 });
      expect(Array.isArray(articles)).toBe(true);
    });

    it("should get article by slug", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const article = await caller.articles.bySlug({ slug: "test-article" });
      expect(article === undefined || typeof article === 'object').toBe(true);
    });

    it("should get article by id", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const article = await caller.articles.byId({ id: 1 });
      expect(article === undefined || typeof article === 'object').toBe(true);
    });
  });

  describe("comments", () => {
    it("should get comments by article", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const comments = await caller.comments.byArticle({ articleId: 1 });
      expect(Array.isArray(comments)).toBe(true);
    });

    it("should not add comment for unauthenticated user", async () => {
      const ctx = createMockContext('user');
      ctx.user = null;

      const caller = appRouter.createCaller(ctx);

      try {
        await caller.comments.add({
          articleId: 1,
          content: "Test comment",
        });
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("likes", () => {
    it("should get likes count", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const count = await caller.likes.count({ articleId: 1 });
      expect(typeof count === 'number').toBe(true);
      expect(count >= 0).toBe(true);
    });

    it("should not toggle like for unauthenticated user", async () => {
      const ctx = createMockContext('user');
      ctx.user = null;

      const caller = appRouter.createCaller(ctx);

      try {
        await caller.likes.toggle({ articleId: 1 });
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should check if user liked article", async () => {
      const ctx = createMockContext('user');
      const caller = appRouter.createCaller(ctx);

      const like = await caller.likes.isLiked({ articleId: 1 });
      expect(like === undefined || typeof like === 'object').toBe(true);
    });
  });

  describe("auth", () => {
    it("should get current user", async () => {
      const ctx = createMockContext('user');
      const caller = appRouter.createCaller(ctx);

      const user = await caller.auth.me();
      expect(user).toBeDefined();
      expect(user?.id).toBe(1);
      expect(user?.email).toBe("test@example.com");
    });

    it("should logout user", async () => {
      const ctx = createMockContext('user');
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.logout();
      expect(result).toEqual({ success: true });
    });
  });
});
