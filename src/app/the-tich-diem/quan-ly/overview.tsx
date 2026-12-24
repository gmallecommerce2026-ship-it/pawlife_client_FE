"use client";
import { Users, Stamp, Gift, Sparkles } from "lucide-react";
import type { Customer } from "./customers";

const box = "rounded-2xl border border-black/5 bg-white p-5";
const WEEK = [["T2", 14], ["T3", 9], ["T4", 11], ["T5", 18], ["T6", 26], ["T7", 41], ["CN", 37]] as const;

export default function Overview({ list, total, go }: { list: Customer[]; total: number; go: (t: string) => void }) {
  const near = list.filter((c) => c.stamps < total && total - c.stamps <= 2);
  const ready = list.filter((c) => c.stamps >= total).length;
  const top = [...list].sort((a, b) => b.stamps - a.stamps).slice(0, 3);
  const logs = list.flatMap((c) => (c.log ?? []).map((l) => `${c.name} · ${l}`)).slice(0, 5);
  const stats = [["Tổng khách", list.length, Users], ["Tem đang có", list.reduce((a, c) => a + c.stamps, 0), Stamp], ["Sắp được quà", near.length, Sparkles], ["Chờ đổi quà", ready, Gift]] as const;
  return (
    <>
      <section className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-[#2A2320] p-6 text-white">
        <div><p className="text-sm opacity-70">Doanh thu từ khách quen, 30 ngày (số mẫu)</p><p className="text-5xl font-black tabular-nums">8.450.000đ</p></div>
        <button onClick={() => go("Thông báo đẩy")} className="rounded-xl bg-[#F09E5B] px-4 py-2.5 text-sm font-bold text-[#2A2320]">Nhắc {near.length} khách sắp được quà</button>
      </section>
      <dl className="grid grid-cols-2 divide-black/5 rounded-2xl border border-black/5 bg-white lg:grid-cols-4 lg:divide-x">
        {stats.map(([l, v, Icon]) => <div key={l} className="p-5"><dt className="flex items-center gap-2 text-sm opacity-70"><Icon className="size-4 text-[#D9622B]" />{l}</dt><dd className="mt-1 text-3xl font-black tabular-nums">{v}</dd></div>)}
      </dl>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <section className={box}>
          <h2 className="font-bold">Tem đã đóng 7 ngày (số mẫu)</h2>
          <div className="mt-4 flex h-48 gap-3">
            {WEEK.map(([d, v]) => <div key={d} className="flex flex-1 flex-col items-center justify-end gap-1 text-xs"><b>{v}</b><div className="w-full rounded-t-lg bg-[#E9854A]" style={{ height: `${(v / 41) * 75}%` }} /><span className="opacity-60">{d}</span></div>)}
          </div>
        </section>
        <section className={box}>
          <h2 className="font-bold">Khách thân thiết</h2>
          {top.map((c) => <div key={c.phone} className="mt-4 flex items-center gap-3 text-sm"><span className="grid size-9 place-items-center rounded-full bg-[#FBE9DC] font-black text-[#D9622B]">{c.name.charAt(0)}</span><b className="min-w-0 flex-1 truncate">{c.name}</b><span className="tabular-nums">{Math.min(c.stamps, total)}/{total}</span></div>)}
        </section>
      </div>
      <section className={box}>
        <div className="flex justify-between"><h2 className="font-bold">Hoạt động gần đây</h2><button className="text-sm font-bold text-[#D9622B]" onClick={() => go("Khách hàng")}>Xem khách hàng</button></div>
        {logs.length ? logs.map((l, i) => <p key={i} className="border-b border-black/5 py-3 text-sm last:border-0">{l}</p>) : <p className="mt-3 text-sm opacity-60">Chưa có hoạt động. Điều chỉnh tem cho một khách để thấy lịch sử tại đây.</p>}
      </section>
    </>
  );
}
