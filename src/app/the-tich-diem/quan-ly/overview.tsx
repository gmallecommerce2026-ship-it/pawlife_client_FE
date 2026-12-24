"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import type { Customer } from "./customers";

const DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"], V = [14, 9, 11, 18, 26, 41, 37];
const pts = V.map((v, i) => `${i * 100},${150 - v * 3}`).join(" ");
const box = "rounded-[28px] bg-white p-6 shadow-[0_12px_40px_-20px_rgba(120,40,10,.25)]";

export default function Overview({ list, setList, total, go }: { list: Customer[]; setList: (l: Customer[]) => void; total: number; go: (t: string) => void }) {
  const [day, setDay] = useState(6);
  const near = list.filter((c) => c.stamps < total).sort((a, b) => b.stamps - a.stamps).slice(0, 4);
  const ready = list.filter((c) => c.stamps >= total).length;
  const logs = list.flatMap((c) => (c.log ?? []).map((l) => `${c.name} · ${l}`)).slice(0, 5);
  const add = (c: Customer) => {
    setList(list.map((x) => (x.phone === c.phone ? { ...x, stamps: x.stamps + 1, log: [`${new Date().toLocaleString("vi-VN")}: Thêm 1 tem`, ...(x.log ?? [])] } : x)));
    toast.success(`Đã đóng 1 tem cho ${c.name}`);
  };
  return (
    <>
      <section className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#2B1712] to-[#6B2415] text-white">
        <div className="flex flex-wrap items-end justify-between gap-4 p-7">
          <div><p className="text-sm opacity-70">Doanh thu từ khách quen, 30 ngày (số mẫu)</p><p className="num text-6xl font-extrabold">8.450.000đ</p></div>
          <p className="text-right" aria-live="polite"><b className="num block text-4xl text-[#FFB27A]">{V[day]} tem</b>{DAYS[day]} tuần này (số mẫu)</p>
        </div>
        <svg viewBox="-20 0 640 160" className="w-full" aria-hidden>
          <polygon points={`0,160 ${pts} 600,160`} fill="#F28C4B" opacity=".25" />
          <polyline points={pts} fill="none" stroke="#FFB27A" strokeWidth="4" strokeLinejoin="round" />
          <circle cx={day * 100} cy={150 - V[day] * 3} r="8" fill="#fff" />
        </svg>
        <div className="grid grid-cols-7 px-2 pb-3">{DAYS.map((d, i) => <button key={d} onClick={() => setDay(i)} onMouseEnter={() => setDay(i)} aria-pressed={i === day} className="rounded-full py-1 text-sm aria-pressed:bg-white/20">{d}</button>)}</div>
      </section>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[["Tổng khách", list.length], ["Tem đang có", list.reduce((a, c) => a + c.stamps, 0)], ["Chờ đổi quà", ready], ["Đã đổi quà (mẫu)", 12]].map(([l, v], i) => <div key={l} className={i === 2 ? "rounded-[28px] bg-[#E2482D] p-6 text-white" : box}><dd className="num text-5xl font-extrabold">{v}</dd><dt className="text-sm opacity-70">{l}</dt></div>)}
      </dl>
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <section className={box}>
          <h2 className="text-2xl font-bold">Sắp được quà</h2>
          {near.map((c) => (
            <div key={c.phone} className="mt-4 flex items-center gap-4">
              <span className="num grid size-12 shrink-0 place-items-center rounded-full p-1 text-lg font-extrabold" style={{ background: `conic-gradient(#E2482D ${(c.stamps / total) * 360}deg, #FBE3D8 0)` }}><span className="grid size-full place-items-center rounded-full bg-white">{c.name.charAt(0)}</span></span>
              <div className="min-w-0 flex-1"><b className="block truncate">{c.name}</b><span className="text-sm opacity-60">Còn {total - c.stamps} tem</span></div>
              <button onClick={() => add(c)} className="flex items-center gap-1 rounded-full bg-[#FBE3D8] px-4 py-2 text-sm font-extrabold text-[#B93620] hover:bg-[#E2482D] hover:text-white"><Plus className="size-4" />1 tem</button>
            </div>
          ))}
          {!near.length && <p className="mt-3 text-sm opacity-60">Mọi khách đều đã đủ thẻ.</p>}
        </section>
        <section className={box}>
          <h2 className="text-2xl font-bold">Hoạt động gần đây</h2>
          {logs.length ? logs.map((l, i) => <p key={i} className="mt-3 border-l-4 border-[#F28C4B] pl-3 text-sm">{l}</p>) : <p className="mt-3 text-sm opacity-60">Chưa có hoạt động. Bấm “1 tem” để đóng tem đầu tiên.</p>}
          <button onClick={() => go("Khách hàng")} className="mt-5 text-sm font-extrabold text-[#E2482D]">Xem tất cả khách hàng</button>
        </section>
      </div>
    </>
  );
}
