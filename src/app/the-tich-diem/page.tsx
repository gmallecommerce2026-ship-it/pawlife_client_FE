"use client";
import Link from "next/link";
import Stage from "./stage";
import Scene3D from "./scene3d";
import Guide from "./guide";

export default function Page() {
  return (
    <main>
      <section className="relative isolate mb-16 overflow-hidden border-b border-[#ECE9E6] bg-[#FBF8F2] py-8 md:py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_28%,rgba(234,144,134,.34),transparent_36%),radial-gradient(circle_at_60%_90%,rgba(242,183,5,.22),transparent_34%),radial-gradient(circle_at_8%_8%,rgba(47,99,148,.18),transparent_40%)]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(22,50,79,.16)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Scene3D />
        <div className="mx-auto grid max-w-6xl items-center gap-2 px-5 lg:grid-cols-2 lg:gap-8">
          <div className="text-center lg:text-left">
            <h1 className="text-balance text-4xl leading-[1.15] md:text-7xl md:leading-[1.1]">Boss nào cũng có thẻ <span className="bg-gradient-to-b from-[#D9A106] to-[#9A6B00] bg-clip-text text-transparent">tích điểm vàng</span></h1>
            <p className="mx-auto my-4 md:my-6 max-w-md text-base md:text-lg lg:mx-0 opacity-80">Mỗi lần ghé quán là một đồng xu dấu chân. Đủ xu thì mở hộp quà.</p>
            <Link href="/the-tich-diem/dang-ky" className="block sm:inline-block rounded-full bg-[#16324F] px-6 py-3.5 font-medium text-white shadow-sm">Nhận thẻ cho boss</Link>
            <Guide />
          </div>
          <Stage />
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5">
      <ol className="grid gap-5 md:grid-cols-3">
        {[["Nhận thẻ", "Khách quét mã tại quầy, điền tên và số điện thoại.", "#2757C4"], ["Tích tem", "Nhân viên thêm một tem cho mỗi lần ghé.", "#D7373F"], ["Đổi quà", "Đủ tem, khách đổi quà và bắt đầu thẻ mới.", "#1E8A5F"]].map(([t, d, c], i) => (
          <li key={t} className="flex overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(16,24,40,.05),0_8px_24px_-16px_rgba(16,24,40,.18)]">
            <span className="num grid w-16 place-items-center border-r-4 border-dashed border-[#F3F6F2] text-4xl font-semibold text-white" style={{ background: c }}>{i + 1}</span>
            <div className="p-5"><h2 className="text-2xl font-medium">{t}</h2><p>{d}</p></div>
          </li>
        ))}
      </ol>
      <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#16324F] p-6 md:p-8 text-white">
        <div><h2 className="text-3xl md:text-5xl font-semibold text-[#F2B705]">199.000đ mỗi tháng</h2><p>Giá minh hoạ. Không giới hạn khách và tem.</p></div>
        <Link href="/the-tich-diem/quan-ly" className="rounded-full bg-[#F2B705] px-7 py-4 font-semibold text-[#16324F]">Mở quầy cho quán</Link>
      </section>
      </div>
      <footer className="mt-20 bg-[#0E2236] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 md:py-12 sm:grid-cols-3">
          <div className="col-span-2 sm:col-span-1"><b className="num text-3xl">PawPass</b><p className="mt-2 text-sm opacity-70">Thẻ tích điểm trên điện thoại cho quán thú cưng, spa và pet shop.</p></div>
          {([["Cho khách", [["Nhận thẻ", "/the-tich-diem/dang-ky"]]], ["Cho quán", [["Tổng quan", "/the-tich-diem/quan-ly"], ["Thiết kế thẻ", "/the-tich-diem/quan-ly?tab=" + encodeURIComponent("Thiết kế thẻ")], ["Biển tại quầy", "/the-tich-diem/quan-ly?tab=signup-sign"]]]] as const).map(([title, links]) => <nav key={title} aria-label={title} className="flex flex-col items-start gap-2 text-sm"><b className="text-[#F2B705]">{title}</b>{links.map(([l, href]) => <Link key={l} href={href} className="opacity-80 hover:underline">{l}</Link>)}</nav>)}
        </div>
        <p className="mx-auto max-w-6xl border-t border-white/10 px-5 py-4 text-xs opacity-60">© 2026 PawPass</p>
      </footer>
    </main>
  );
}
