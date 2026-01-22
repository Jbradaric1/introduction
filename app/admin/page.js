"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";
import AdminTable from "../../components/AdminTable";
import AdminForm from "../../components/AdminForm";
import LogoutButton from "../../components/LogoutButton";

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      const role = session.user.user_metadata?.role ?? "user";

      if (role !== "admin") {
        router.push("/user");
        return;
      }

      setLoading(false);
    };

    checkSession();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-semibold">
        Loading admin panel...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-blue-600">
          Admin: Animal Management
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => setShowForm(!showForm)}
            className={`px-4 py-2 rounded font-semibold transition ${
              showForm
                ? "bg-red-500 hover:bg-red-600"
                : "bg-green-500 hover:bg-green-600"
            } text-white`}
          >
            {showForm ? "Cancel" : "New Animal"}
          </button>

          <LogoutButton />
        </div>
      </div>

      {/* CREATE FORM */}
      {showForm && (
        <AdminForm
          onSaved={() => {
            setShowForm(false);
            setRefresh((prev) => prev + 1);
          }}
        />
      )}

      {/* TABLE (READ + UPDATE + DELETE) */}
      <AdminTable refresh={refresh} />
    </div>
  );
}
