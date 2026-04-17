import { os } from "@orpc/server";
import { z } from "zod";

const findPlanet = os
  .input(z.object({ id: z.number().int().min(1) }))
  .handler(async ({ input }) => ({
    id: input.id,
    name: "Earth",
  }));

export const router = {
  health: os.handler(async () => ({
    status: "ok" as const,
    timestamp: new Date().toISOString(),
  })),
  planet: {
    find: findPlanet,
  },
};

export type AppRouter = typeof router;
