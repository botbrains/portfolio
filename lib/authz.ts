import { auth, hasAuthConfig } from "@/auth";

export interface AdminIdentity {
  githubId: string;
  name: string;
  login: string;
}

function allowedIds(): string[] {
  return (process.env.ADMIN_GITHUB_IDS || "129420545")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export async function getAdminSession(): Promise<AdminIdentity | null> {
  if (!hasAuthConfig) return null;
  try {
    const session = await auth();
    const githubId = (session?.user as unknown as { githubId?: string } | undefined)
      ?.githubId;
    if (!githubId) return null;
    if (!allowedIds().includes(String(githubId))) return null;
    return {
      githubId: String(githubId),
      name: session?.user?.name ?? "Admin",
      login: session?.user?.email ?? String(githubId),
    };
  } catch (error) {
    console.error("getAdminSession:", error);
    return null;
  }
}

export async function requireAdmin(): Promise<AdminIdentity> {
  const admin = await getAdminSession();
  if (!admin) throw new Error("Not authorized");
  return admin;
}
