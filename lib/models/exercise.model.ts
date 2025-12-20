import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

export default class ExerciseModel {
  async create(data: Prisma.ExerciseCreateInput) {
    const newExercise = await prisma.exercise.create({ data });
    console.log("New exercise created: " + newExercise);
    return newExercise;
  }

  async delete(id: string) {
    const deletedExercise = await prisma.exercise.delete({ where: { id } });
    console.log("Exercise deleted: " + deletedExercise);
    return deletedExercise;
  }

  async getById(id: string) {
    const exercise = await prisma.exercise.findUnique({ where: { id } });
    console.log("Exercise find by id: " + exercise);
    return exercise;
  }

  async getByRoutineId(routineId: string) {
    // Find all RoutineExercises for this routineId and include exercise details
    const routineExercises = await prisma.routineExercise.findMany({
      where: { routineId },
      include: {
        exercise: true,
        routine: false,
      },
      orderBy: {
        order: "asc",
      },
    });
    // Map to just the exercises
    const exercises = routineExercises.map((re) => re.exercise);
    console.log(
      `Exercises found by routine id ${routineId}: ${JSON.stringify(exercises)}`
    );
    return exercises;
  }
}
