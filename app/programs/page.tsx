import { auth } from '@/lib/auth'
import React from 'react'

const page = async () => {
  const session = await auth();

  return (
    <div>
      {session?.user.image}
    </div>
  )
}

export default page
