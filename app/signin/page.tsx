import { redirect } from "next/navigation"
import { signIn } from "@/lib/auth"
import { providerMap } from "@/auth.config"
import { AuthError } from "next-auth"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const SIGNIN_ERROR_URL = "/error"

export default async function SignInPage(props: {
  searchParams: Promise<{ callbackUrl: string | undefined }>
}) {
  const searchParams = await props.searchParams;

  return (
    <div className="flex flex-col gap-2 items-center justify-center h-dvh">
      <div className="grid text-center w-64">
        <div className="font-archivo font-bold text-3xl">Sign in</div>

        <div className="p-4 bg-gray-200 mt-4 grid gap-2 rounded-xl">

          {Object.values(providerMap).map((provider) => (
            <form
              key={provider.id}
              action={async () => {
                "use server"
                try {
                  await signIn(provider.id, {
                    // redirectTo: searchParams?.callbackUrl ?? "",
                    redirectTo: "/"
                  })
                } catch (error) {
                  // Signin can fail for a number of reasons, such as the user
                  // not existing, or the user not having the correct role.
                  // In some cases, you may want to redirect to a custom error
                  if (error instanceof AuthError) {
                    return redirect(`${SIGNIN_ERROR_URL}?error=${error.type}`)
                  }

                  // Otherwise if a redirects happens Next.js can handle it
                  // so you can just re-thrown the error and let Next.js handle it.
                  // Docs:
                  // https://nextjs.org/docs/app/api-reference/functions/redirect#server-component
                  throw error
                }
              }}
            >
              <Button type="submit" className="py-4" size="lg">
                {provider.name.toLowerCase() === "github" ? (
                  <div className="p-1 rounded-full bg-white">
                    <Image src="/svg/github.svg" height={20} width={20} alt="Github" />
                  </div>
                ) : (
                  <div className="p-1 rounded-full bg-white">
                    <Image src="/svg/google.svg" height={20} width={20} alt="Google" />
                  </div>
                )}
                Sign in with {provider.name}
              </Button>
            </form>
          ))}
        </div>
      </div>
    </div>
  )
}