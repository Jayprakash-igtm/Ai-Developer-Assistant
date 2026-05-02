import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";
import { signToken } from "@/lib/auth";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      try {
        await connectDB();

        let dbUser = await User.findOne({ email: user.email });

        if (!dbUser) {
          dbUser = await User.create({
            firstName: user.name?.split(" ")[0] || "",
            lastName: user.name?.split(" ")[1] || "",
            email: user.email,
            password: null,
            provider: account?.provider,
          });
        }

        // 🔥 Generate YOUR JWT
        const token = signToken({
          userId: dbUser._id.toString(),
        });

        // 👉 Attach token to user object
        user.jwt = token;

        return true;
      } catch (err) {
        console.error('Next auth:',err);
        return false;
      }
    },

    async jwt({ token, user }) {
      if (user?.jwt) {
        token.jwt = user.jwt;
      }
      return token;
    },

    async session({ session, token }) {
      session.jwt = token.jwt as string;
      return session;
    },
  },
});

export { handler as GET, handler as POST };