import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

export default class WorkoutLogModel {
  async create(data: Prisma.WorkoutLogCreateInput) {
    const newWorkoutLog = await prisma.workoutLog.create({ data });
    console.log("New workout log created: " + JSON.stringify(newWorkoutLog));
    return newWorkoutLog;
  }

  async delete(id: string) {
    const deletedWorkoutLog = await prisma.workoutLog.delete({ where: { id } });
    console.log("Workout log deleted: " + JSON.stringify(deletedWorkoutLog));
    return deletedWorkoutLog;
  }

  async getById(id: string) {
    const workoutLog = await prisma.workoutLog.findUnique({
      where: { id },
      include: {
        routine: true,
        user: true,
        setLogs: true,
      },
    });
    console.log("Workout log found by id: " + JSON.stringify(workoutLog));
    return workoutLog;
  }

  async getByUserId(userId: string) {
    const workoutLogs = await prisma.workoutLog.findMany({
      where: { userId },
      include: {
        routine: true,
        setLogs: true,
      },
      orderBy: {
        date: "desc",
      },
    });
    console.log(
      "Workout logs found by user id: " + JSON.stringify(workoutLogs)
    );
    return workoutLogs;
  }

  async getByRoutineId(routineId: string) {
    const workoutLogs = await prisma.workoutLog.findMany({
      where: { routineId },
      include: {
        user: true,
        setLogs: true,
      },
      orderBy: {
        date: "desc",
      },
    });
    console.log(
      "Workout logs found by routine id: " + JSON.stringify(workoutLogs)
    );
    return workoutLogs;
  }
}
