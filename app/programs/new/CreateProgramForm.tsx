"use client"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { zodResolver } from "@hookform/resolvers/zod"
import { createProgramSchema } from '@/lib/schema/zod-schemas';
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { z } from "zod"
import { useRouter } from 'next/navigation';
import { createProgramAction } from '@/lib/actions';
import { toast } from 'sonner';

const CreateProgramForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof createProgramSchema>>({
    resolver: zodResolver(createProgramSchema),
    defaultValues: {
      name: "",
      description: ""
    }
  });

  async function onSubmit(values: z.infer<typeof createProgramSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    const createProgram = await createProgramAction(values);
    // console.log("Create program result in client: " + createProgram.success);

    if (createProgram.success)
      toast.success(createProgram.message)
    else
      toast.error(createProgram.message)

    router.replace("/");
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
              <FormLabel>Program title</FormLabel>
              <FormControl>
                <Input placeholder="e.g PPL, Arnold Split" {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Program description</FormLabel>
              <FormControl>
                <Input placeholder="(Optional)" {...field} />
              </FormControl>
              <FormDescription>
                Describe this program.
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
  // return (
  // <FormField control={form.control} name=""
  // )
}

export default CreateProgramForm