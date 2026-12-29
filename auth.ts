import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const hasAuthConfig = Boolean(
  process.env.AUTH_GITHUB_ID &&
    process.env.AUTH_GITHUB_SECRET &&
    process.env.AUTH_SECRET,
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  // A fallback only prevents Auth.js from complaining at module load in
  // unconfigured previews. Admin routes check hasAuthConfig before calling auth().
  secret: process.env.AUTH_SECRET || "portfolio-preview-auth-disabled",
  providers: hasAuthConfig ? [GitHub] : [],
  session: { strategy: "jwt" },
  pages: { signIn: "/admin" },
  callbacks: {
    jwt({ token, account }) {
      const augmented = token as typeof token & { githubId?: string };
      if (account?.provider === "github") {
        augmented.githubId = account.providerAccountId;
      }
      return token;
    },
    session({ session, token }) {
      const augmentedToken = token as typeof token & { githubId?: string };
      (session.user as unknown as { githubId?: string }).githubId =
        typeof augmentedToken.githubId === "string"
          ? augmentedToken.githubId
          : token.sub;
      return session;
    },
  },
});
