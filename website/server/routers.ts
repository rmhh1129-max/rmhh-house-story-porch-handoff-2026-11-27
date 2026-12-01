import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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

  contact: router({
    send: publicProcedure
      .input(
        z.object({
          name: z.string().min(1).max(120),
          email: z.string().email().max(320),
          phone: z.string().min(1).max(40),
          message: z.string().min(1).max(5000).refine(value => value.trim().split(/\s+/).filter(Boolean).length <= 500, "Message must be 500 words or fewer"),
        })
      )
      .mutation(async ({ input }) => {
        await notifyOwner({
          title: `RMHH PRIVATE SIGNAL: ${input.name}`,
          content: `${input.name} <${input.email}>\nPhone: ${input.phone}\n\n${input.message}`,
        });
        return { success: true } as const;
      }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
