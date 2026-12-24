"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Trang quán có khung riêng, không dùng thanh menu công khai
export default function Nav() {
  const path = usePathname();
  if (/\/(quan-ly|dang-ky|thiet-lap)/.test(path)) return null;
  return (
      <nav className="bg-[#16324F] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <Link href="/the-tich-diem" className="num text-3xl font-semibold">PawPass</Link>
          <div className="flex items-center gap-4 text-sm font-semibold"><Link href="/the-tich-diem/quan-ly">Dành cho quán</Link><Link href="/the-tich-diem/dang-ky" className="rounded-full bg-white px-4 py-2 text-[#16324F]">Nhận thẻ</Link></div>
        </div>
      </nav>
  );
}
