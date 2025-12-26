import { Header2 } from "@/components/typography/headers";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const user = (await auth())?.user;

  const programs = await prisma.program.findMany({
    where: {
      userId: user?.id
    }
  });

  return (
    <div className="min-h-screen">
      <div className="flex justify-between items-center">
        <Header2>Programs</Header2>
        <Button size="sm">
          <Link href="/programs/new">Create program</Link>
        </Button>
      </div>
      <div className="p-2 rounded-xl w-full font-archivo bg-gray-100 mt-2 border border-gray-300/50 grid gap-2">
        {programs.length ? programs.map(program => (
          <Link href={`/programs/${program.id}`} key={program.id}>
            <div className='w-full p-2 rounded-md space-y-2 bg-gray-200/50 hover:bg-gray-200/70 transition border border-gray-300/50 shadow-2xl'>
              <div>
                <div className="text-lg font-medium">{program.name}</div>
                {program.description && <div className="text-sm opacity-40">{program.description}</div>}
              </div>

              <div className="text-sm opacity-65">
                {program.createdAt
                  ? new Date(program.createdAt).toLocaleDateString()
                  : "No date available"}
              </div>
            </div>
          </Link>
        )) : (<div className="text-muted">You do not have any programs yet.</div>)}
      </div>
    </div >
  );
}