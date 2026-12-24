"use client";
import Link from "next/link";
import { useState } from "react";
import { Stamp } from "lucide-react";
import { StampCard } from "./shared";

export default function Page() {
  const [n, setN] = useState(3);
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20">
      <section className="grid items-center gap-12 py-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-6xl font-extrabold leading-[1.05] md:text-8xl">Boss nào cũng có hộ chiếu riêng</h1>
          <p className="my-6 max-w-md text-lg">Mỗi lần ghé quán, spa hay pet shop là thêm một con dấu. Đủ dấu thì tới điểm đến: phần quà của quán.</p>
          <Link href="/the-tich-diem/dang-ky" className="inline-block rounded-full bg-[#D7373F] px-7 py-4 font-extrabold text-white">Làm hộ chiếu cho boss</Link>
        </div>
        <div className="flex flex-col items-center gap-5">
          <StampCard name="Bông" filled={n} />
          <button onClick={() => setN(n >= 10 ? 0 : n + 1)} className="flex items-center gap-2 rounded-2xl border-b-8 border-[#8F1F26] bg-[#D7373F] px-8 py-4 font-extrabold text-white active:translate-y-1 active:border-b-4"><Stamp />{n >= 10 ? "Đổi quà, mở trang mới" : "Đóng dấu thử"}</button>
        </div>
      </section>
      <ol className="grid gap-5 md:grid-cols-3">
        {[["Làm hộ chiếu", "Khách quét mã tại quầy, điền tên và số điện thoại.", "#2757C4"], ["Đóng dấu", "Nhân viên đóng một dấu cho mỗi lần ghé.", "#D7373F"], ["Tới điểm đến", "Đủ dấu, khách đổi quà và mở trang mới.", "#1E8A5F"]].map(([t, d, c], i) => (
          <li key={t} className="flex overflow-hidden rounded-2xl bg-white shadow-lg">
            <span className="num grid w-16 place-items-center border-r-4 border-dashed border-[#F3F6F2] text-4xl font-extrabold text-white" style={{ background: c }}>{i + 1}</span>
            <div className="p-5"><h2 className="text-2xl font-bold">{t}</h2><p>{d}</p></div>
          </li>
        ))}
      </ol>
      <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-[#16324F] p-8 text-white">
        <div><h2 className="text-5xl font-extrabold text-[#F2B705]">199.000đ mỗi tháng</h2><p>Giá minh hoạ. Không giới hạn hộ chiếu và con dấu.</p></div>
        <Link href="/the-tich-diem/quan-ly" className="rounded-full bg-[#F2B705] px-7 py-4 font-extrabold text-[#16324F]">Mở quầy cho quán</Link>
      </section>
    </main>
  );
}
