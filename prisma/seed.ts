import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const exercises = [
  // --- CHEST ---
  { name: "Barbell Bench Press", muscleGroup: "Chest", equipment: "Barbell" },
  {
    name: "Incline Dumbbell Press",
    muscleGroup: "Chest",
    equipment: "Dumbbell",
  },
  { name: "Cable Crossover", muscleGroup: "Chest", equipment: "Cable" },
  { name: "Push Up", muscleGroup: "Chest", equipment: "Bodyweight" },
  { name: "Dips", muscleGroup: "Chest", equipment: "Bodyweight" },

  // --- BACK ---
  { name: "Deadlift", muscleGroup: "Back", equipment: "Barbell" },
  { name: "Pull Up", muscleGroup: "Back", equipment: "Bodyweight" },
  { name: "Lat Pulldown", muscleGroup: "Back", equipment: "Machine" },
  { name: "Seated Cable Row", muscleGroup: "Back", equipment: "Cable" },
  { name: "Bent Over Barbell Row", muscleGroup: "Back", equipment: "Barbell" },

  // --- LEGS ---
  { name: "Barbell Squat", muscleGroup: "Legs", equipment: "Barbell" },
  { name: "Leg Press", muscleGroup: "Legs", equipment: "Machine" },
  { name: "Romanian Deadlift", muscleGroup: "Legs", equipment: "Barbell" },
  { name: "Leg Extension", muscleGroup: "Legs", equipment: "Machine" },
  { name: "Lying Leg Curl", muscleGroup: "Legs", equipment: "Machine" },
  { name: "Bulgarian Split Squat", muscleGroup: "Legs", equipment: "Dumbbell" },
  { name: "Calf Raise", muscleGroup: "Legs", equipment: "Machine" },

  // --- SHOULDERS ---
  {
    name: "Overhead Press (OHP)",
    muscleGroup: "Shoulders",
    equipment: "Barbell",
  },
  { name: "Lateral Raise", muscleGroup: "Shoulders", equipment: "Dumbbell" },
  { name: "Face Pull", muscleGroup: "Shoulders", equipment: "Cable" },
  { name: "Arnold Press", muscleGroup: "Shoulders", equipment: "Dumbbell" },

  // --- ARMS ---
  { name: "Barbell Curl", muscleGroup: "Biceps", equipment: "Barbell" },
  { name: "Hammer Curl", muscleGroup: "Biceps", equipment: "Dumbbell" },
  { name: "Tricep Rope Pushdown", muscleGroup: "Triceps", equipment: "Cable" },
  { name: "Skullcrushers", muscleGroup: "Triceps", equipment: "Barbell" },
];

const programs: Prisma.ProgramCreateInput[] = [
  {
    id: "1",
    name: "PPL",
    description: "Push / Pull / Legs",
    user: {
      connect: {
        email: "mchlgtmtn@gmail.com",
      },
    },
  },
];

export async function main() {
  // for (const m of muscleTargetData) {
  //   await prisma.muscleTarget.create({ data: m });
  // }
  // for (const p of programTypesData) {
  //   await prisma.programType.create({ data: p });
  // }

  // Pre built EXERCISES
  for (const exercise of exercises) {
    await prisma.exercise.upsert({
      where: { name: exercise.name },
      update: {},
      create: exercise,
    });
  }

  // Pre built PROGRAMS
  for (const program of programs) {
    await prisma.program.upsert({
      where: { id: program.id },
      update: {},
      create: program,
    });
  }
}

main();
