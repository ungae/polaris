import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { adminSupabase } from "./adminSupabase";
import crypto from "crypto";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Guest",
      credentials: {
        name: { label: "Name", type: "text", placeholder: "닉네임을 입력하세요" },
      },
      async authorize(credentials) {
        if (!credentials?.name?.trim()) return null;
        
        const name = credentials.name.trim();
        const email = `${name.toLowerCase().replace(/\s+/g, ".")}@guest.polaris`;
        
        // Check if user already exists by email (to allow returning guests)
        const { data: existingUser } = await adminSupabase
          .from("users")
          .select("*")
          .eq("email", email)
          .single();
          
        if (existingUser) {
          return {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
          };
        }

        // Generate valid UUID v4
        const newId = crypto.randomUUID();
        
        // Insert new user into database so foreign key constraints pass
        const { error } = await adminSupabase
          .from("users")
          .insert([{ id: newId, name, email, reputation: 0 }]);
          
        if (error) {
          console.error("Failed to create user in DB:", error);
          return null;
        }

        return {
          id: newId,
          name,
          email,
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
