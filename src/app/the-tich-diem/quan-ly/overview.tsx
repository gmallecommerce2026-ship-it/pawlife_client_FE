"use client";
import toast from "react-hot-toast";
import type { Customer } from "./customers";

const box = "rounded-[28px] bg-white p-6 shadow-[0_12px_40px_-20px_rgba(120,40,10,.25)]";

export default function Overview({ list, setList, total, go }: { list: Customer[]; setList: (l: Customer[]) => void; total: number; go: (t: string) => void }) {
  const board = [...list].sort((a, b) => b.stamps - a.stamps);
  const logs = list.flatMap((c) => (c.log ?? []).map((l) => `${c.name} · ${l}`)).slice(0, 5);
  const add = (c: Customer) => {
    setList(list.map((x) => (x.phone === c.phone ? { ...x, stamps: x.stamps + 1, log: [`${new Date().toLocaleString("vi-VN")}: Thêm 1 tem`, ...(x.log ?? [])] } : x)));
    toast.success(`Đã đóng 1 tem cho ${c.name}`);
  };
  return (
    <>
      <section className="rounded-[28px] bg-[#0E2236] p-4 text-white shadow-2xl md:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-extrabold text-[#F2B705]">Chuyến sắp đến quà</h2>
          <p className="text-sm opacity-70">{list.length} hộ chiếu, {list.reduce((a, c) => a + c.stamps, 0)} con dấu</p>
        </div>
        {board.map((c) => {
          const left = Math.max(total - c.stamps, 0);
          return (
            <div key={c.phone} className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-3">
              <span className="flex w-44 gap-0.5 font-mono font-bold text-[#F2B705]" aria-label={c.name}>{[...c.name.toUpperCase().slice(0, 9).padEnd(9)].map((ch, i) => <span aria-hidden key={i} className="grid h-7 w-[18px] place-items-center rounded-sm bg-black/40">{ch}</span>)}</span>
              <div className="flex min-w-32 flex-1 gap-1" aria-label={`${Math.min(c.stamps, total)}/${total} dấu`}>{Array.from({ length: total }, (_, i) => <span key={i} className={`h-2.5 flex-1 rounded-full ${i < c.stamps ? "bg-[#F2B705]" : "bg-white/15"}`} />)}</div>
              <span className={`w-24 text-sm font-bold ${left === 0 ? "text-[#5EE0A0]" : left <= 2 ? "text-[#FF8A8F]" : "opacity-60"}`}>{left === 0 ? "Đã đến" : left <= 2 ? "Sắp đến" : `Còn ${left}`}</span>
              <button onClick={() => (left ? add(c) : go("Khách hàng"))} className="w-28 rounded-lg bg-white/10 py-2 text-sm font-bold hover:bg-[#D7373F]">{left ? "Đóng dấu" : "Đổi quà"}</button>
            </div>
          );
        })}
      </section>
      <section className={box}>
        <h2 className="text-2xl font-bold">Nhật ký đóng dấu</h2>
        {logs.length ? logs.map((l, i) => <p key={i} className="mt-3 border-l-4 border-[#D7373F] pl-3 text-sm">{l}</p>) : <p className="mt-3 text-sm opacity-60">Chưa có con dấu nào hôm nay. Bấm “Đóng dấu” ở bảng trên.</p>}
      </section>
    </>
  );
}
