import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function Home() {
  const user = (await auth())?.user;

  // const programs = await programModel.getProgramByUserId(user!.id);
  const programs = await prisma.program.findMany({
    where: {
      userId: user?.id
    }
  });

  return (
    <div className=" min-h-screen flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 font-archivo text-[#333333]">
        Superblog
      </h1>

      <div className="p-2 rounded-xl w-full font-archivo">
        {programs.length ? programs.map(program => (
          <div key={program.id}>
            <span>
              {program.createdAt
                ? new Date(program.createdAt).toLocaleDateString()
                : "No date available"}
            </span>
          </div>
        )) : (<div>You do not have any programs yet.</div>)}
      </div>
    </div>
  );
}