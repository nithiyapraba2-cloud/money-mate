import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "../../lib/session";
import { logout } from "../actions/auth";

async function DashboardContent() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-4">
        Welcome to Your Dashboard
      </h1>
      <form action={logout}>
        <button
          type="submit"
          className="text-sm text-gray-600 border border-gray-300 rounded-lg px-3 py-1"
        >
          Log out
        </button>
      </form>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-4 text-gray-500">Loading...</p>}>
      <DashboardContent />
    </Suspense>
  );
}
