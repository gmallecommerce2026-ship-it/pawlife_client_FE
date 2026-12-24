"use client";
import toast from "react-hot-toast";
import { StampCard, type Card } from "../shared";
import type { Customer } from "./customers";

const box = "rounded-2xl bg-white p-6 shadow-[0_12px_40px_-20px_rgba(120,40,10,.25)]";

export default function Overview({ list, setList, card, go }: { list: Customer[]; setList: (l: Customer[]) => void; card: Card; go: (t: string) => void }) {
  const board = [...list].sort((a, b) => b.stamps - a.stamps);
  const logs = list.flatMap((c) => (c.log ?? []).map((l) => `${c.name} · ${l}`)).slice(0, 5);
  const total = card.total;
  const stats = [["Khách", list.length], ["Tem đang có", list.reduce((a, c) => a + c.stamps, 0)], ["Sắp đủ tem", list.filter((c) => c.stamps < total && total - c.stamps <= 2).length], ["Chờ đổi quà", list.filter((c) => c.stamps >= total).length]] as const;
  const add = (c: Customer) => {
    setList(list.map((x) => (x.phone === c.phone ? { ...x, stamps: x.stamps + 1, log: [`${new Date().toLocaleString("vi-VN")}: Thêm 1 tem`, ...(x.log ?? [])] } : x)));
    toast.success(`Đã đóng 1 tem cho ${c.name}`);
  };
  return (
    <>
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([l, v]) => <div key={l} className="rounded-2xl bg-white p-5"><dt className="text-sm opacity-70">{l}</dt><dd className="num text-4xl font-extrabold">{v}</dd></div>)}</dl>
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-4">
      <section className="rounded-2xl bg-[#0E2236] p-4 text-white md:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-extrabold text-[#F2B705]">Tiến độ tích tem</h2>
          
        </div>
        {board.map((c) => {
          const left = Math.max(total - c.stamps, 0);
          return (
            <div key={c.phone} className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-3">
              <b className="w-40 truncate">{c.name}</b>
              <div className="flex min-w-32 flex-1 gap-1" aria-label={`${Math.min(c.stamps, total)}/${total} tem`}>{Array.from({ length: total }, (_, i) => <span key={i} className={`h-2.5 flex-1 rounded-full ${i < c.stamps ? "bg-[#F2B705]" : "bg-white/15"}`} />)}</div>
              <span className={`w-24 text-sm font-bold ${left === 0 ? "text-[#5EE0A0]" : left <= 2 ? "text-[#FF8A8F]" : "opacity-60"}`}>{left === 0 ? "Đủ tem" : left <= 2 ? "Sắp đủ" : `Còn ${left}`}</span>
              <button onClick={() => (left ? add(c) : go("Khách hàng"))} className="w-28 rounded-lg bg-white/10 py-2 text-sm font-bold hover:bg-[#D7373F]">{left ? "Thêm tem" : "Đổi quà"}</button>
            </div>
          );
        })}
      </section>
      <section className={box}>
        <h2 className="text-2xl font-bold">Lịch sử tích tem</h2>
        {logs.length ? logs.map((l, i) => <p key={i} className="mt-3 border-l-4 border-[#D7373F] pl-3 text-sm">{l}</p>) : <p className="mt-3 text-sm opacity-60">Chưa có lượt tích tem nào. Bấm “Thêm tem” ở bảng trên.</p>}
      </section>
      </div>
      <aside className="flex flex-col items-center gap-3 rounded-2xl bg-white p-4">
        <h2 className="self-start text-xl font-bold">Thẻ khách đang dùng</h2>
        <StampCard card={card} />
        <button onClick={() => go("Thiết kế thẻ")} className="w-full rounded-xl border border-[#16324F]/20 py-2.5 text-sm font-bold">Sửa thiết kế thẻ</button>
      </aside>
      </div>
    </>
  );
}
