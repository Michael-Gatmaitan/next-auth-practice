import { auth } from "@/lib/auth";

export default async function Home() {
  const user = (await auth())?.user;

  return (
    <div className=" min-h-screen flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 font-sans text-[#333333]">
        Superblog
      </h1>

      {user?.id}

      {/* <ol className="list-decimal list-inside font-sans">
        {users.map((user) => (
          <li key={user.id} className="mb-2">
            {user.name}
          </li>
        ))}
      </ol> */}
    </div>
  );
}