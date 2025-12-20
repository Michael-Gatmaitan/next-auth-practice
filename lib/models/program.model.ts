import { Prisma } from "@/app/generated/prisma/client";
import prisma from "../prisma";

export default class ProgramModel {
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
}
