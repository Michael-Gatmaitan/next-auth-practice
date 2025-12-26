import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

class RoutineModel {
  async create(data: Prisma.RoutineCreateInput) {
    const newRoutine = await prisma.routine.create({ data });
    console.log("New routine created: " + newRoutine);
    return newRoutine;
  }

  async delete(id: string) {
    const deletedRoutine = await prisma.routine.delete({ where: { id } });
    console.log("Routine deleted: " + deletedRoutine);
    return deletedRoutine;
  }

  async getById(id: string) {
    const routine = await prisma.routine.findUnique({ where: { id } });
    console.log("Routine find by id: " + routine);
    return routine;
  }

  async getByProgramId(programId: string) {
    const routines = await prisma.routine.findMany({
      where: { programId },
      include: {
        routineExercises: {
          include: {
            exercise: true,
          },
          orderBy: {
            order: "asc",
          },
        },
      },
    });
    console.log("Routines found by program id: " + routines);
    return routines;
  }
}

export const routineModel = new RoutineModel();
