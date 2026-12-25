"use client";
import toast from "react-hot-toast";
import { StampCard, type Card } from "../shared";
import { Tiles, Towers } from "./dash3d";
import type { Customer } from "./customers";

const box = "rounded-2xl bg-white p-6 shadow-[0_12px_40px_-20px_rgba(120,40,10,.25)]";

export default function Overview({ list, setList, card, go }: { list: Customer[]; setList: (l: Customer[]) => void; card: Card; go: (t: string) => void }) {
  const active = list.filter((c) => !c.used);
  const board = [...list].sort((a, b) => b.stamps - a.stamps);
  const logs = list.flatMap((c) => (c.log ?? []).map((l) => `${c.name} · ${l}`)).slice(0, 5);
  const total = card.total;
  const stats = [["Khách", list.length], ["Tem đang có", active.reduce((a, c) => a + c.stamps, 0)], ["Sắp đủ tem", active.filter((c) => c.stamps < total && total - c.stamps <= 2).length], ["Chờ đổi quà", active.filter((c) => c.stamps >= total).length]] as const;
  const add = (c: Customer) => {
    setList(list.map((x) => (x.phone === c.phone ? { ...x, stamps: x.stamps + 1, last: Date.now(), log: [`${new Date().toLocaleString("vi-VN")}: Thêm 1 tem`, ...(x.log ?? [])] } : x)));
    toast.success(`Đã đóng 1 tem cho ${c.name}`);
  };
  return (
    <>
      <Tiles stats={stats} />
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-4">
      <Towers list={list} total={total} add={add} />
      <section className="rounded-2xl bg-white p-4 md:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl md:text-3xl font-semibold">Tiến độ tích tem</h2>
          
        </div>
        {board.map((c) => {
          const left = Math.max(total - c.stamps, 0);
          return (
            <div key={c.phone} className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#ECE9E6] pt-3">
              <b className="w-full truncate sm:w-40">{c.name}</b>
              <div className="flex min-w-32 flex-1 gap-1" aria-label={`${Math.min(c.stamps, total)}/${total} tem`}>{Array.from({ length: total }, (_, i) => <span key={i} className={`h-2.5 flex-1 rounded-full ${i < c.stamps ? "bg-[#F2B705]" : "bg-black/5"}`} />)}</div>
              <span className={`flex-1 sm:flex-none sm:w-24 text-sm font-medium ${left === 0 ? "text-emerald-600" : left <= 2 ? "text-rose-600" : "opacity-60"}`}>{c.used ? "Đã đổi" : left === 0 ? "Đủ tem" : left <= 2 ? "Sắp đủ" : `Còn ${left}`}</span>
              <button disabled={c.used} onClick={() => (left ? add(c) : go("Khách hàng"))} className="disabled:opacity-30 w-28 rounded-lg border border-[#ECE9E6] py-2 text-sm font-medium hover:bg-[#F4F4F3]">{c.used ? "Hết hạn" : left ? "Thêm tem" : "Đổi quà"}</button>
            </div>
          );
        })}
      </section>
      <section className={box}>
        <h2 className="text-2xl font-medium">Lịch sử tích tem</h2>
        {logs.length ? logs.map((l, i) => <p key={i} className="mt-3 border-l border-[#D7373F] pl-3 text-sm">{l}</p>) : <p className="mt-3 text-sm opacity-60">Chưa có lượt tích tem nào. Bấm “Thêm tem” ở bảng trên.</p>}
      </section>
      </div>
      <aside className="flex flex-col items-center gap-3 rounded-2xl bg-white p-4">
        <h2 className="self-start text-xl font-medium">Thẻ khách đang dùng</h2>
        <StampCard card={card} />
        <button onClick={() => go("Thiết kế thẻ")} className="w-full rounded-xl border border-[#16324F]/20 py-2.5 text-sm font-medium">Sửa thiết kế thẻ</button>
      </aside>
      </div>
    </>
  );
}
