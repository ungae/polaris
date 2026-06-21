import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Guest",
      credentials: {
        name: { label: "Name", type: "text", placeholder: "닉네임을 입력하세요" },
      },
      async authorize(credentials) {
        if (!credentials?.name?.trim()) return null;
        return {
          id: Math.random().toString(36).slice(2),
          name: credentials.name.trim(),
          email: `${credentials.name.trim().toLowerCase().replace(/\s+/g, ".")}@guest.polaris`,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as any).id = token.id;
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
