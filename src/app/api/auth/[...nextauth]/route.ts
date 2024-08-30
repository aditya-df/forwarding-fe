import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          console.log("Attempting to authenticate:", credentials?.email);
          const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_API_URL}/auth/login`, {
            method: 'POST',
            body: JSON.stringify({
              email: credentials?.email,
              pass: credentials?.password
            }),
            headers: { "Content-Type": "application/json" }
          });

          const user = await res.json();
          console.log("API response:", user);

          if (res.ok && user.access_token) {
            console.log("Authentication successful");
            return { id: "1", name: credentials?.email, email: credentials?.email, accessToken: user.access_token };
          } else {
            console.log("Authentication failed:", res.status, user);
            return null;
          }
        } catch (error) {
          console.error("Error during authentication:", error);
          return null;
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user && 'accessToken' in user) {
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      session.accessToken = token.accessToken;
      return session;
    }
  },
  pages: {
    signIn: '/',
  }
});

export { handler as GET, handler as POST };
