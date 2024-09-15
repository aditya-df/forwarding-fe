import NextAuth from "next-auth"

declare module "next-auth" {
  interface User {
    accessToken?: string
    permissions?: any
    userId?: number
  }

  interface Session {
    accessToken?: string
    permissions?: any
    userId?: number
  }
}
