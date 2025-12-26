"use client"

import { usePathname } from "next/navigation"
import UserAvatar from '../nav/user-avatar'
import { Header1 } from '@/components/typography/headers';
import BackButton from './back-button';

interface HeaderContentProps {
  userName: string | null | undefined;
}

export default function HeaderContent({ userName }: HeaderContentProps) {
  const pathname = usePathname();
  const showBackButton = pathname !== '/';

  return (
    <div className="flex items-center justify-between sticky top-0 py-2">
      <div className="flex items-center gap-2">
        {showBackButton && <BackButton />}
        <Header1>
          {userName ? (
            `Hello, ${userName.split(" ")[0]}`
          ) : "New here?"}
        </Header1>
      </div>

      <UserAvatar />
    </div>
  )
}

