import Link from "next/link";
export const metadata = { title: "PawPass | Thẻ tích điểm trên điện thoại" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FCFAF8] text-[#2A2320]">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 font-semibold">
        <Link href="/the-tich-diem" className="text-2xl font-black">PawPass</Link>
        <div className="flex gap-5 text-sm"><Link href="/the-tich-diem/dang-ky">Nhận thẻ</Link><Link href="/the-tich-diem/quan-ly">Dành cho quán</Link></div>
      </nav>
      {children}
    </div>
  );
}
