import { programModel } from '@/lib/models/program.model';
import React from 'react'

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const program = await programModel.getById(id);

  if (!program) {
    return <div>Program not found.</div>
  }

  return (
    <div>
      {program.name}
    </div>
  )
}

export default page