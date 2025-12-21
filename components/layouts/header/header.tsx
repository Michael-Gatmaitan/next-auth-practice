import { auth } from '@/lib/auth';
import UserAvatar from '../nav/user-avatar'
import { SignOut } from '@/components/signout-btn';

const Header = async () => {
  const session = await auth();

  return (
    <div className="flex items-center justify-between sticky top-0 py-2">
      <div className="font-archivo font-bold text-2xl">

        {session?.user.name ? (
          `Hello, ${session?.user.name?.split(" ")[0]}`
        ) : "New here?"}
      </div>

      <UserAvatar />
    </div>
  )
}

export default Header
