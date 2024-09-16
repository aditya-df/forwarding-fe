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
            return {
              id: user.userId,
              name: credentials?.email,
              email: credentials?.email,
              accessToken: user.access_token,
              permissions: user.permissions,
              userId: user.userId
            };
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
      if (user) {
        token.accessToken = user.accessToken;
        token.userId = user.userId;
        
        // Create a compact representation of permissions
        if (user.permissions) {
          token.compactPermissions = user.permissions.reduce((acc: Record<string, any>, perm: any) => {
            acc[perm.permission.name] = {
              view: perm.view,
              create: perm.create,
              edit: perm.edit,
              delete: perm.delete,
              category: perm.permission.category
            };
            return acc;
          }, {});
        }
      }
      return token;
    },
    async session({ session, token, user }) {
      session.accessToken = token.accessToken as string | undefined;
      session.permissions = token.compactPermissions;
      session.userId = token.userId as number | undefined;
      return session;
    }
  },
  
  pages: {
    signIn: '/',
  }
});

export { handler as GET, handler as POST };
