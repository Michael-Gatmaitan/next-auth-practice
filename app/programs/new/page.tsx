import React from 'react'
import CreateProgramForm from './CreateProgramForm'
import { Header2 } from '@/components/typography/headers'

const page = () => {
  return (
    <div>
      <Header2>Create program</Header2>
      <CreateProgramForm />
    </div>
  )
}

export default page
