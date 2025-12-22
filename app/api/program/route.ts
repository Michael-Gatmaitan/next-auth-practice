import { Prisma } from "@/app/generated/prisma/client";
import { auth } from "@/lib/auth";
import { programModel } from "@/lib/models/program.model";
import { revalidatePath } from "next/cache";

export const POST = async (req: Request, res: Response) => {
  const body: Prisma.ProgramCreateWithoutUserInput = await req.json();
  const session = await auth();

  try {
    const newProgram = programModel.create({
      ...body,
      user: {
        connect: {
          id: session?.user.id,
        },
      },
    });

    revalidatePath("/");
    return Response.json(newProgram);
  } catch (err) {
    return Response.json({ message: err });
  }
};
