import { DefaultSession } from "next-auth";
// import { type JWT } from "next-auth/jwt";

// Extend the Session type
declare module "next-auth" {
  interface Session {
    user: {
      id: string; // Add the 'id' property
    } & DefaultSession["user"];
  }
}

// Extend the JWT type
declare module "next-auth/jwt" {
  interface JWT {
    id: string; // Add the 'id' property to the token
  }
}
