import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

export default class SetLogModel {
  async create(data: Prisma.SetLogCreateInput) {
    const newSetLog = await prisma.setLog.create({ data });
    console.log("New set log created: " + JSON.stringify(newSetLog));
    return newSetLog;
  }

  async delete(id: string) {
    const deletedSetLog = await prisma.setLog.delete({ where: { id } });
    console.log("Set log deleted: " + JSON.stringify(deletedSetLog));
    return deletedSetLog;
  }

  async getById(id: string) {
    const setLog = await prisma.setLog.findUnique({
      where: { id },
      include: {
        workoutLog: true,
        exercise: true,
      },
    });
    console.log("Set log found by id: " + JSON.stringify(setLog));
    return setLog;
  }

  async getByWorkoutLogId(workoutLogId: string) {
    const setLogs = await prisma.setLog.findMany({
      where: { workoutLogId },
      include: {
        exercise: true,
      },
      orderBy: {
        setNumber: "asc",
      },
    });
    console.log("Set logs found by workout log id: " + JSON.stringify(setLogs));
    return setLogs;
  }

  async getByExerciseId(exerciseId: string) {
    const setLogs = await prisma.setLog.findMany({
      where: { exerciseId },
      include: {
        workoutLog: {
          include: {
            routine: true,
          },
        },
        exercise: true,
      },
      orderBy: {
        workoutLog: {
          date: "desc",
        },
      },
    });
    console.log("Set logs found by exercise id: " + JSON.stringify(setLogs));
    return setLogs;
  }

  async update(id: string, data: Prisma.SetLogUpdateInput) {
    const updatedSetLog = await prisma.setLog.update({
      where: { id },
      data,
    });
    console.log("Set log updated: " + JSON.stringify(updatedSetLog));
    return updatedSetLog;
  }
}
