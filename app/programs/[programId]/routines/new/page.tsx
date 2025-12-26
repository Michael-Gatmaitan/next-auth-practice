import { Header2 } from '@/components/typography/headers'
import CreateRoutineForm from './CreateRoutineForm'

const page = async () => {
  return (
    <div>
      <Header2>Create Routine</Header2>
      <CreateRoutineForm />
    </div>
  )
}

export default page