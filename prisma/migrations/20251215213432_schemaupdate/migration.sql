-- CreateEnum
CREATE TYPE "ProgramType" AS ENUM ('PUSH', 'PULL', 'LEGS', 'UPPER_BODY', 'LOWER_BODY');

-- CreateTable
CREATE TABLE "MuscleTarget" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "MuscleTarget_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Exercise" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "userId" TEXT,
    "program" "ProgramType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Exercise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ExerciseToMuscleTarget" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ExerciseToMuscleTarget_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "MuscleTarget_name_key" ON "MuscleTarget"("name");

-- CreateIndex
CREATE INDEX "_ExerciseToMuscleTarget_B_index" ON "_ExerciseToMuscleTarget"("B");

-- AddForeignKey
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ExerciseToMuscleTarget" ADD CONSTRAINT "_ExerciseToMuscleTarget_A_fkey" FOREIGN KEY ("A") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ExerciseToMuscleTarget" ADD CONSTRAINT "_ExerciseToMuscleTarget_B_fkey" FOREIGN KEY ("B") REFERENCES "MuscleTarget"("id") ON DELETE CASCADE ON UPDATE CASCADE;
