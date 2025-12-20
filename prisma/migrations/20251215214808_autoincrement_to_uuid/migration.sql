/*
  Warnings:

  - The primary key for the `Exercise` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `MuscleTarget` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Post` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `_ExerciseToMuscleTarget` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "_ExerciseToMuscleTarget" DROP CONSTRAINT "_ExerciseToMuscleTarget_A_fkey";

-- DropForeignKey
ALTER TABLE "_ExerciseToMuscleTarget" DROP CONSTRAINT "_ExerciseToMuscleTarget_B_fkey";

-- AlterTable
ALTER TABLE "Exercise" DROP CONSTRAINT "Exercise_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Exercise_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Exercise_id_seq";

-- AlterTable
ALTER TABLE "MuscleTarget" DROP CONSTRAINT "MuscleTarget_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "MuscleTarget_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "MuscleTarget_id_seq";

-- AlterTable
ALTER TABLE "Post" DROP CONSTRAINT "Post_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Post_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Post_id_seq";

-- AlterTable
ALTER TABLE "_ExerciseToMuscleTarget" DROP CONSTRAINT "_ExerciseToMuscleTarget_AB_pkey",
ALTER COLUMN "A" SET DATA TYPE TEXT,
ALTER COLUMN "B" SET DATA TYPE TEXT,
ADD CONSTRAINT "_ExerciseToMuscleTarget_AB_pkey" PRIMARY KEY ("A", "B");

-- AddForeignKey
ALTER TABLE "_ExerciseToMuscleTarget" ADD CONSTRAINT "_ExerciseToMuscleTarget_A_fkey" FOREIGN KEY ("A") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ExerciseToMuscleTarget" ADD CONSTRAINT "_ExerciseToMuscleTarget_B_fkey" FOREIGN KEY ("B") REFERENCES "MuscleTarget"("id") ON DELETE CASCADE ON UPDATE CASCADE;
