"use client"
import { useSession, signIn, signOut } from "next-auth/react"
import { Button } from "./ui/button"

export default function Component() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="text-destructive">Loading...</div>
  }

  if (session && session.user) {
    return (
      <>
        Signed in as {session.user.email} <br />
        <Button onClick={() => signOut()}>Sign out</Button>
      </>
    )
  }
  return (
    <>
      Not signed in <br />
      <Button onClick={() => signIn()}>Sign in</Button>
    </>
  )
}