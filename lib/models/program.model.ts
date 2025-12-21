import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

class ProgramModel {
  async create(data: Prisma.ProgramCreateInput) {
    const newProgram = await prisma.program.create({ data });
    console.log("New program created: " + newProgram);
    return newProgram;
  }

  async delete(id: string) {
    const deletedProgram = await prisma.program.delete({ where: { id } });
    console.log("Program deleted: " + deletedProgram);
    return deletedProgram;
  }

  async getById(id: string) {
    const program = await prisma.program.findUnique({ where: { id } });
    console.log("Program find by id: " + program);
    return program;
  }

  async getProgramByUserId(id: string) {
    const programs = await prisma.program.findMany({
      where: {
        userId: id,
      },
    });
    console.log(`Programs created by ${id}`);
    return programs;
  }
}

export const programModel = new ProgramModel();
