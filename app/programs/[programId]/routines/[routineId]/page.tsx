import { Header2, Header3 } from "@/components/typography/headers";
import { routineModel } from "@/lib/models/routine.model";
import { routineExerciseModel, RoutineExerciseWithExercise } from "@/lib/models/routineExercise.model";
import DialogDemo from "./AddExerciseToRoutine";

const page = async ({ params }: { params: Promise<{ programId: string, routineId: string }> }) => {
  const { programId, routineId } = await params;

  const routine = await routineModel.getById(routineId);

  if (!routine) {
    return <div>Routine not found.</div>
  }

  const routineExercises = await routineExerciseModel.getByRoutineId(routineId);

  return (
    <div>
      <Header2>
        {routine.name}
      </Header2>

      <div className="mt-2 flex items-center justify-between">
        <div>
          <Header3>Routine Exercises</Header3>
          <div className="text-sm">
            Exercises for this routine
          </div>
        </div>
        <DialogDemo />
      </div>

      <div>
        {routineExercises.length > 0 ? (
          <DisplayRoutineExercises routineExercises={routineExercises} />
        ) : (
          <div>No routine exercises yet.</div>
        )}
      </div>
    </div>
  )
}

const DisplayRoutineExercises = ({ routineExercises }: { routineExercises: RoutineExerciseWithExercise }) => {
  return (
    <div>
      {routineExercises.map(routineExercise => (
        <div key={routineExercise.id}>
          <div>{routineExercise.exercise.name}</div>
        </div>
      ))}
    </div>
  )
}

export default page