"use client";
import Link from "next/link";
import Stage from "./stage";

export default function Page() {
  return (
    <main>
      <section className="mb-16 overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,#2F6394,#16324F_45%,#081726)] py-12 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 lg:grid-cols-2">
          <div>
            <h1 className="text-6xl font-extrabold leading-[1.05] md:text-8xl">Boss nào cũng có thẻ <span className="bg-gradient-to-b from-[#FFF3B0] to-[#F2B705] bg-clip-text text-transparent">tích điểm vàng</span></h1>
            <p className="my-6 max-w-md text-lg opacity-80">Mỗi lần ghé quán là một đồng xu dấu chân. Đủ xu thì mở hộp quà.</p>
            <Link href="/the-tich-diem/dang-ky" className="inline-block rounded-full bg-white px-7 py-4 font-extrabold text-[#16324F]">Nhận thẻ cho boss</Link>
          </div>
          <Stage />
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5">
      <ol className="grid gap-5 md:grid-cols-3">
        {[["Nhận thẻ", "Khách quét mã tại quầy, điền tên và số điện thoại.", "#2757C4"], ["Tích tem", "Nhân viên thêm một tem cho mỗi lần ghé.", "#D7373F"], ["Đổi quà", "Đủ tem, khách đổi quà và bắt đầu thẻ mới.", "#1E8A5F"]].map(([t, d, c], i) => (
          <li key={t} className="flex overflow-hidden rounded-2xl bg-white shadow-lg">
            <span className="num grid w-16 place-items-center border-r-4 border-dashed border-[#F3F6F2] text-4xl font-extrabold text-white" style={{ background: c }}>{i + 1}</span>
            <div className="p-5"><h2 className="text-2xl font-bold">{t}</h2><p>{d}</p></div>
          </li>
        ))}
      </ol>
      <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-[#16324F] p-8 text-white">
        <div><h2 className="text-5xl font-extrabold text-[#F2B705]">199.000đ mỗi tháng</h2><p>Giá minh hoạ. Không giới hạn khách và tem.</p></div>
        <Link href="/the-tich-diem/quan-ly" className="rounded-full bg-[#F2B705] px-7 py-4 font-extrabold text-[#16324F]">Mở quầy cho quán</Link>
      </section>
      </div>
      <footer className="mt-20 bg-[#0E2236] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
          <div><b className="num text-3xl">PawPass</b><p className="mt-2 text-sm opacity-70">Thẻ tích điểm trên điện thoại cho quán thú cưng, spa và pet shop.</p></div>
          {([["Cho khách", [["Nhận thẻ", "/the-tich-diem/dang-ky"]]], ["Cho quán", [["Tổng quan", "/the-tich-diem/quan-ly"], ["Thiết kế thẻ", "/the-tich-diem/quan-ly?tab=" + encodeURIComponent("Thiết kế thẻ")], ["Biển tại quầy", "/the-tich-diem/quan-ly?tab=signup-sign"]]]] as const).map(([title, links]) => <nav key={title} aria-label={title} className="flex flex-col items-start gap-2 text-sm"><b className="text-[#F2B705]">{title}</b>{links.map(([l, href]) => <Link key={l} href={href} className="opacity-80 hover:underline">{l}</Link>)}</nav>)}
        </div>
        <p className="mx-auto max-w-6xl border-t border-white/10 px-5 py-4 text-xs opacity-60">© 2026 PawPass</p>
      </footer>
    </main>
  );
}
