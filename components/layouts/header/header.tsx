import { auth } from '@/lib/auth';
import UserAvatar from '../nav/user-avatar'

const Header = async () => {
  const session = await auth();

  return (
    <div className="flex items-center justify-between">
      <div className="font-archivo font-bold text-2xl">Hello, {session?.user.name?.split(" ")[0]}</div>

      <UserAvatar />
    </div>
  )
}

export default Header
