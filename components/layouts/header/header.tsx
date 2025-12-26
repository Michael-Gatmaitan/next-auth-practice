import { auth } from '@/lib/auth';
import HeaderContent from './header-content';

const Header = async () => {
  const session = await auth();

  return <HeaderContent userName={session?.user.name} />
}

export default Header
