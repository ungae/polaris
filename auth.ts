import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Guest",
      credentials: {
        name: { label: "Name", type: "text", placeholder: "Enter your name" },
      },
      async authorize(credentials) {
        if (!credentials?.name || typeof credentials.name !== "string") return null;
        const name = credentials.name.trim();
        if (!name) return null;
        return {
          id: Math.random().toString(36).slice(2),
          name,
          email: `${name.toLowerCase().replace(/\s+/g, ".")}@guest.polaris`,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    session({ session, token }) {
      if (session.user) (session.user as any).id = token.id;
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
});
