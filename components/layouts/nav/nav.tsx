import UserAvatar from "./user-avatar";

const Nav = () => {

  return (
    <nav className="w-full sticky top-0 z-10">
      <div className="flex items-center justify-between mx-3 my-3 px-3 min-h-14 rounded-xl border dark:border-white/15 border-black/15 bg-white/10 dark:bg-black/20 backdrop-blur-md">
        <div className="font-bold">...</div>

        <UserAvatar />
      </div>
    </nav>
  );
}

export default Nav
