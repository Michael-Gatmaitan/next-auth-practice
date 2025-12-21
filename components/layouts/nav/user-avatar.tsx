"use client"

import { useSession, signIn } from "next-auth/react"
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
// import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Link from "next/link";
import { SignOut } from "@/components/signout-btn";

const UserAvatar = () => {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <Skeleton className="h-12 w-12 rounded-full" />
  }

  if (!session || !session.user) return <Button onClick={() => signIn()}>Log in</Button>
  const { image, name } = session.user;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className='h-full flex items-center bg-gray-300 dark:bg-gray:200 p-1 rounded-full' size="icon-lg">
          {name && image ? (
            <Avatar>
              <AvatarImage src={image} alt={name} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          ) : null
          }
        </Button>
      </PopoverTrigger>
      <PopoverContent className="mr-3">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="leading-none font-medium">Menu</h4>
            <p className="text-muted-foreground opacity-65 text-sm">
              Profile, Dashboard, and Metrics
            </p>
          </div>

          {/* <Button asChild>
            <Link href="/profile">
              Go to profile
            </Link>
          </Button> */}
          <SignOut />

        </div>
      </PopoverContent>
    </Popover >
  )
}

export default UserAvatar
