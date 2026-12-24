"use client";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Card, DEMO, StampCard, btn, field } from "../shared";

const TABS = ["Tổng quan", "Khách hàng", "Thiết kế thẻ", "Thông báo"];
const SEED = [
  { name: "Minh Anh", phone: "0901 000 001", pet: "Bơ", stamps: 7 },
  { name: "Quốc Huy", phone: "0901 000 002", pet: "Mực", stamps: 3 },
  { name: "Thu Trang", phone: "0901 000 003", pet: "Đậu", stamps: 8 },
  { name: "Gia Bảo", phone: "0901 000 004", pet: "Sữa", stamps: 1 },
];
const WEEK = [["T2", 14], ["T3", 9], ["T4", 11], ["T5", 18], ["T6", 26], ["T7", 41], ["CN", 37]] as const;
const panel = "rounded-3xl bg-white p-6";

export default function Page() {
  const [tab, setTab] = useState(TABS[0]);
  const [card, setCard] = useState<Card>(DEMO);
  const [list, setList] = useState(SEED);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const stamp = (phone: string) => {
    const c = list.find((x) => x.phone === phone)!;
    const full = c.stamps >= card.total;
    setList(list.map((x) => (x === c ? { ...x, stamps: full ? 0 : x.stamps + 1 } : x)));
    toast.success(full ? `Đã đổi quà cho ${c.name}` : `Đã đóng tem cho ${c.name}`);
  };
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-5 pb-20">
      <Toaster />
      <h1 className="text-3xl font-black">{card.shop}</h1>
      <div className="flex gap-2 overflow-x-auto">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} aria-pressed={t === tab} className={`whitespace-nowrap rounded-full px-5 py-2 font-semibold ${t === tab ? "bg-[#12372E] text-white" : "bg-white"}`}>{t}</button>)}</div>

      {tab === TABS[0] && (
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <section className={panel}>
            <h2 className="font-bold">Tem đã đóng trong tuần: 156</h2>
            <div className="mt-6 flex h-56 items-end gap-3">{WEEK.map(([d, v]) => <div key={d} className="flex h-full flex-1 flex-col justify-end text-center text-sm"><b>{v}</b><div className="rounded-t-xl bg-[#F09E5B]" style={{ height: `${v * 2}%` }} />{d}</div>)}</div>
          </section>
          <section className={panel}>
            <h2 className="font-bold">Sắp được nhận quà</h2>
            {list.filter((c) => card.total - c.stamps <= 1).map((c) => <p key={c.phone} className="mt-3 flex justify-between"><span>{c.name} và {c.pet}</span><b>{Math.min(c.stamps, card.total)}/{card.total}</b></p>)}
          </section>
        </div>
      )}

      {tab === TABS[1] && (
        <section className={panel}>
          <input aria-label="Tìm khách" placeholder="Tìm theo tên hoặc số điện thoại" value={q} onChange={(e) => setQ(e.target.value)} className={field} />
          {list.filter((c) => (c.name + c.phone).toLowerCase().includes(q.toLowerCase())).map((c) => (
            <div key={c.phone} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12372E]/10 py-4">
              <div><b>{c.name}</b><p className="text-sm">{c.phone}, bé {c.pet}</p></div>
              <div className="flex items-center gap-4"><b>{Math.min(c.stamps, card.total)}/{card.total} tem</b><button onClick={() => stamp(c.phone)} className={btn}>{c.stamps >= card.total ? "Đổi quà" : "Đóng tem"}</button></div>
            </div>
          ))}
        </section>
      )}

      {tab === TABS[2] && (
        <div className="grid items-start gap-6 md:grid-cols-2">
          <section className={panel + " space-y-4"}>
            <label className="block font-semibold">Tên quán<input className={field} value={card.shop} onChange={(e) => setCard({ ...card, shop: e.target.value })} /></label>
            <label className="block font-semibold">Phần quà<input className={field} value={card.reward} onChange={(e) => setCard({ ...card, reward: e.target.value })} /></label>
            <label className="block font-semibold">Số tem: {card.total}<input type="range" min={4} max={12} className="w-full accent-[#F09E5B]" value={card.total} onChange={(e) => setCard({ ...card, total: +e.target.value })} /></label>
            <div className="flex gap-3">{["#12372E", "#233A8B", "#7A2849", "#222222"].map((c) => <button key={c} aria-label={`Màu ${c}`} aria-pressed={card.color === c} onClick={() => setCard({ ...card, color: c })} className="size-10 rounded-full ring-offset-2 aria-pressed:ring-4 ring-[#F09E5B]" style={{ background: c }} />)}</div>
          </section>
          <div className="flex justify-center"><StampCard card={card} /></div>
        </div>
      )}

      {tab === TABS[3] && (
        <section className={panel + " max-w-xl space-y-4"}>
          <label className="block font-semibold">Tin nhắn gửi đến {list.length} khách<textarea maxLength={120} rows={3} className={field} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Thứ Ba này tặng đôi tem cho mọi đơn" /></label>
          <button disabled={!msg.trim()} className={btn} onClick={() => { toast.success("Đã gửi thông báo (demo)"); setMsg(""); }}>Gửi thông báo</button>
        </section>
      )}
    </main>
  );
}
