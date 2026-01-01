"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAdminAuthenticated");
    if (isAuthenticated !== "true") {
      router.push("/login"); 
    }
  }, [router]);

  return (
    <div>
      <h1>Welcome to Admin Dashboard</h1>
    </div>
  );
}