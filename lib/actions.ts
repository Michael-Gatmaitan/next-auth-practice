"use server";

import { revalidatePath } from "next/cache";
import { auth } from "./auth";
import { programModel } from "./models/program.model";
import { createProgramSchema, CreateProgramSchema } from "./schema/zod-schemas";

export async function createProgramAction(
  createProgramValues: CreateProgramSchema
) {
  const session = await auth();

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

    // return Response.json(newProgram);
    // return { message: "Program created" };
  } catch (err) {
    return {
      message: "Error occurred during creating program " + err,
      success: false,
    };
  }
}
