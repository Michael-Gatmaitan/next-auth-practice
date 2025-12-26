import { Header2, Header3, Header4 } from '@/components/typography/headers';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/auth';
import { programModel } from '@/lib/models/program.model';
import { routineModel } from '@/lib/models/routine.model';
import Link from 'next/link';
import { redirect } from 'next/navigation';

const page = async ({ params }: { params: Promise<{ programId: string }> }) => {
  const { programId } = await params;
  const session = await auth();
  const program = await programModel.getById(programId);

  if (!program) {
    return <div>Program not found.</div>
  }

  if (program.userId !== session?.user.id) {
    redirect("/");
  }

  const routines = await routineModel.getByProgramId(program.id);

  return (
    <div>
      <div className="font-medium text-xs opacity-40">Program</div>
      <div className="space-y-1">
        <Header2>{program.name}</Header2>
        <div>{program.description}</div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <Header3>Routines</Header3>
        <Button size="sm" asChild>
          <Link href={`/programs/${programId}/routines/new`}>
            Create routine
          </Link>
        </Button>
      </div>
      <div className="grid gap-2 rounded-xl mt-2 bg-gray-100 dark:bg-gray-900 p-2 border border-gray-300/50 dark:border-gray-700/50">
        {routines.length >= 1 ? routines.map(routine => (
          <Link key={routine.id} href={`/programs/${programId}/routines/${routine.id}`}>
            <div className="w-full p-2 rounded-md space-y-2 bg-gray-200/50 dark:bg-gray-800 hover:bg-gray-200/70 dark:hover:bg-gray-800/70 transition border border-gray-300/50 dark:border-gray-700/50 shadow-2xl">
              {/* <div className="">{routine.name}</div> */}
              <Header4>{routine.name}</Header4>
            </div>
          </Link>
        )) : (
          <div>
            No routines in this program yet.
          </div>
        )}
      </div>
    </div >
  )
}

export default page