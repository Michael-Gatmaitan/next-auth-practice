"use server";

import { revalidatePath } from "next/cache";
import { auth } from "./auth";
import { programModel } from "./models/program.model";
import {
  createProgramSchema,
  CreateProgramSchema,
  createRoutineSchema,
  CreateRoutineSchema,
} from "./schema/zod-schemas";
import { routineModel } from "./models/routine.model";

export async function createProgramAction(
  createProgramValues: CreateProgramSchema
) {
  const session = await auth();

  if (!session) return { message: "Please login first.", success: false };

  const parsedValue = createProgramSchema.parse(createProgramValues);

  try {
    const newProgram = await programModel.create({
      ...parsedValue,
      user: {
        connect: {
          id: session?.user.id,
        },
      },
    });

    if (newProgram.id) {
      revalidatePath("/");
      return { message: "Program created", success: true };
    } else return { message: "Program failed to create", success: false };
  } catch (err) {
    return {
      message: "Error occurred during creating program " + err,
      success: false,
    };
  }
}

export async function createRoutineAction(
  createRoutineValues: CreateRoutineSchema & { programId: string }
) {
  const session = await auth();

  if (!session) return { message: "Please login first.", success: false };

  const { name, programId } = createRoutineValues;

  const parsedValue = createRoutineSchema.parse({ name });

  try {
    const newRoutine = await routineModel.create({
      name: parsedValue.name,
      program: {
        connect: {
          id: programId,
        },
      },
    });

    if (newRoutine.id) {
      revalidatePath(`/programs/${programId}`);
      return { message: "Routine created", success: true };
    } else return { message: "Program failed to create", success: false };
  } catch (err) {
    return {
      message: "Error occurred during creating routine " + err,
      success: false,
    };
  }
}
