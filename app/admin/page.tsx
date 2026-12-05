import type { Metadata } from "next";
import { cookies } from "next/headers";
import LoginForm from "./_components/LoginForm";
import AdminPanel from "./_components/AdminPanel";
import { SESSION_COOKIE, verifyToken } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  const isAuthenticated = await verifyToken(session?.value);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return <AdminPanel />;
}
