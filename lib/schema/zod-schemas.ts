import { Prisma } from "@/app/generated/prisma/client";
import * as z from "zod";

export const createProgramSchema = z.object({
  name: z.string().min(2, { error: "Program title required." }),
  description: z.string().optional(),
}) satisfies z.ZodType<Prisma.ProgramCreateWithoutUserInput>;

export type CreateProgramSchema = z.infer<typeof createProgramSchema>;

export const createRoutineSchema = z.object({
  name: z.string().min(2, { error: "Routine title required." }),
}) satisfies z.ZodType<Prisma.RoutineCreateWithoutProgramInput>;

export type CreateRoutineSchema = z.infer<typeof createRoutineSchema>;
