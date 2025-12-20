import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

export default class RoutineExerciseModel {
  async create(data: Prisma.RoutineExerciseCreateInput) {
    const newRoutineExercise = await prisma.routineExercise.create({ data });
    console.log("New routineExercise created: " + newRoutineExercise);
    return newRoutineExercise;
  }

  async delete(id: string) {
    const deletedRoutineExercise = await prisma.routineExercise.delete({
      where: { id },
    });
    console.log("RoutineExercise deleted: " + deletedRoutineExercise);
    return deletedRoutineExercise;
  }

  async getById(id: string) {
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

  async getByRoutineId(routineId: string) {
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
