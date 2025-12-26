import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

export type RoutineExerciseWithExercise = Prisma.RoutineExerciseGetPayload<{
  include: { exercise: true };
}>[];

class RoutineExerciseModel {
  async create(
    data: Prisma.RoutineExerciseCreateInput
  ): Promise<Prisma.RoutineExerciseGetPayload<Record<string, never>>> {
    const newRoutineExercise = await prisma.routineExercise.create({ data });
    console.log("New routineExercise created: " + newRoutineExercise);
    return newRoutineExercise;
  }

  async delete(
    id: string
  ): Promise<Prisma.RoutineExerciseGetPayload<Record<string, never>>> {
    const deletedRoutineExercise = await prisma.routineExercise.delete({
      where: { id },
    });
    console.log("RoutineExercise deleted: " + deletedRoutineExercise);
    return deletedRoutineExercise;
  }

  async getById(id: string): Promise<Prisma.RoutineExerciseGetPayload<{
    include: { exercise: true; routine: true };
  }> | null> {
    const routineExercise = await prisma.routineExercise.findUnique({
      where: { id },
      include: {
        exercise: true,
        routine: true,
      },
    });
    console.log("RoutineExercise find by id: " + routineExercise);
    return routineExercise;
  }

  async getByRoutineId(routineId: string): Promise<
    Prisma.RoutineExerciseGetPayload<{
      include: { exercise: true };
    }>[]
  > {
    const routineExercises = await prisma.routineExercise.findMany({
      where: { routineId },
      include: {
        exercise: true,
      },
      orderBy: {
        order: "asc",
      },
    });
    console.log(
      "RoutineExercises found by routine id: " +
        JSON.stringify(routineExercises)
    );
    return routineExercises;
  }
}

export const routineExerciseModel = new RoutineExerciseModel();
