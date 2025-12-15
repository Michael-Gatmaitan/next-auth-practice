import { getServerSession } from "next-auth";
import type { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "./prisma";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
      allowDangerousEmailAccountLinking: true,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  session: {
    strategy: "jwt", // Must use JWT strategy to use this method
  },
  callbacks: {
    async jwt({ token, user }) {
      // If a user signs in, the user object will be available here
      if (user) {
        token.id = user.id; // Add the user id to the token
      }
      return token;
    },
    async session({ session, token }) {
      // Pass the id from the token to the session object that is sent to the client
      if (session.user) {
        const userWithId = session.user as typeof session.user & {
          id?: string;
        };
        userWithId.id = (token as { id?: string }).id;
      }
      return session;
    },
  },
};

export async function getCurrentUserId() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  // `id` is added to the session user by the Prisma adapter
  const user = session.user as typeof session.user & { id?: string };
  return user.id;
  // return user.id ?? null;
}
