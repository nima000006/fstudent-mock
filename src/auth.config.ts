import { NextAuthConfig } from "next-auth";

export const authConfig = {
  // pages: {
  //   signIn: "/login",
  //   newUser: "/register",
  // },
  callbacks: {},
  providers: [],
} satisfies NextAuthConfig;
