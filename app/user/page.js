"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";
import AnimalListUser from "../../components/AnimalListUser";

export default function UserPage() {
  const router = useRouter();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login");
        return;
      }

      const userRole = session.user.user_metadata.role || "user";
      setRole(userRole);

      if (userRole === "admin") {
        router.push("/admin");
      }

      setLoading(false);
    };

    fetchUser();
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Animals (User View)</h1>
      <AnimalListUser />
    </div>
  );
}
