"use client";
import { useState } from "react";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import { StampCard, useStored, type Card } from "../shared";

const STEPS = [
  ["Thiết kế thẻ tích điểm", "Thẻ Apple và Google Wallet khách sẽ nhìn thấy.", "Thiết kế thẻ", ["Tải logo PNG nền trong suốt.", "Chọn màu nền và màu dải tem.", "Đặt phần thưởng và quy định sau khi đổi quà."]],
  ["Đặt mã QR đăng ký", "Khách quét tại quầy và đăng ký trong vài giây.", "signup-sign", ["Chỉnh tiêu đề và kiểu biển.", "In hoặc lưu PDF rồi đặt ở quầy."]],
  ["Tích tem cho khách", "Thử trên một khách trước khi mở chương trình.", "Khách hàng", ["Tìm theo tên hoặc số điện thoại.", "Thêm tem, hoặc đổi quà khi đã đủ."]],
] as const;

export default function Start({ card, go }: { card: Card; go: (t: string) => void }) {
  const [done, setDone] = useStored<number[]>("pawpass-steps", []);
  const [open, setOpen] = useState(0);
  return (
    <div className="max-w-4xl space-y-6 pt-2">
      <section className="flex items-center justify-between gap-8 rounded-2xl bg-white p-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl">Chào mừng đến với PawPass</h2>
          <p className="mt-2 max-w-md text-[#667085]">Hoàn thành {STEPS.length} bước để đưa chương trình tích điểm vào hoạt động.</p>
          <p className="mt-5 inline-block rounded-full bg-[#F4F4F3] px-4 py-2 text-sm">{done.length} / {STEPS.length} hoàn thành</p>
          <progress value={done.length} max={STEPS.length} aria-label="Tiến độ" className="mt-4 block h-1.5 w-full accent-[#16324F]" />
        </div>
        <div className="hidden w-36 shrink-0 rotate-3 sm:block" inert><StampCard card={card} /></div>
      </section>
      {STEPS.map(([title, desc, to, items], i) => {
        const ok = done.includes(i);
        return (
          <section key={title} className="overflow-hidden rounded-2xl bg-white">
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center gap-5 p-6 text-left">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#F4F4F3] text-[#667085]">{ok ? <Check className="size-5 text-emerald-600" /> : i + 1}</span>
              <span className="flex-1"><span className="block font-medium">{title}</span><span className="text-sm text-[#667085]">{desc}</span></span>
              <ChevronDown className={"size-4 text-[#667085] transition-transform " + (open === i ? "rotate-180" : "")} />
            </button>
            {open === i && (
              <div className="border-t border-[#ECE9E6] p-6">
                <ol className="space-y-3">{items.map((t, k) => <li key={t} className="flex items-center gap-3 text-sm"><span className="grid size-6 place-items-center rounded-full bg-[#F4F4F3] text-xs">{k + 1}</span>{t}</li>)}</ol>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={ok} onChange={() => setDone(ok ? done.filter((x) => x !== i) : [...done, i])} />Đánh dấu hoàn thành</label>
                  <button onClick={() => go(to)} className="flex items-center gap-2 rounded-xl bg-[#16324F] px-4 py-2.5 text-sm font-medium text-white shadow-sm">Mở<ArrowRight className="size-4" /></button>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
