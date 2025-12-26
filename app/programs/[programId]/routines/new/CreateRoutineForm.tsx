"use client";

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { createProgramSchema, createRoutineSchema } from '@/lib/schema/zod-schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { createRoutineAction } from '@/lib/actions';
import { toast } from 'sonner';
import { useParams } from 'next/navigation';

const CreateRoutineForm = () => {
  const router = useRouter();
  const params = useParams();
  const programId = params.programId!.toString();

  const form = useForm<z.infer<typeof createRoutineSchema>>({
    resolver: zodResolver(createRoutineSchema),
    defaultValues: {
      name: "",
    }
  });

  if (!programId) return <div>Program id required.</div>;

  async function onSubmit(values: z.infer<typeof createProgramSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    const createRoutine = await createRoutineAction({ ...values, programId });

    if (createRoutine.success)
      toast.success(createRoutine.message)
    else
      toast.error(createRoutine.message)

    router.replace(`/programs/${programId}`);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid gap-4 mt-2">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Routine title</FormLabel>
              <FormControl>
                <Input placeholder="e.g Chest & Triceps, Back, Upper Body" {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-2 grid-cols-2">
          <Button type="submit">Submit</Button>
          <Button onClick={() => form.reset()} variant="outline">Clear</Button>
        </div>
      </form>
    </Form>
  )
}

export default CreateRoutineForm