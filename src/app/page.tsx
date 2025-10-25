"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to login page when app starts
    router.push("/login");
  }, [router]);

  return null; // or a loading spinner if you want
}
