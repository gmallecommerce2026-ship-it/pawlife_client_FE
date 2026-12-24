"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Quán phải thiết lập xong mới vào được dashboard
export default function Guard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let done = false;
    try { done = !!localStorage.getItem("pawpass-onboarded"); } catch {}
    if (done) setOk(true); else router.replace("/the-tich-diem/thiet-lap");
  }, [router]);
  return ok ? <>{children}</> : null;
}
