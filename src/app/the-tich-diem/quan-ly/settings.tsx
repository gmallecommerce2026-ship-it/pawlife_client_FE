"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { field, useStored, type Card } from "../shared";

type S = { values: Record<string, string>; staff: { name: string; role: string }[]; scanners: string[] };
const EMPTY: S = { values: {}, staff: [], scanners: [] };
const main = "rounded-xl bg-[#16324F] px-4 py-2.5 text-sm font-medium text-white";
const FORMS: Record<string, [string, string, string][]> = {
  "Doanh nghiệp": [["shop", "Tên quán", "text"], ["address", "Địa chỉ", "text"], ["hotline", "Số điện thoại quán", "tel"]],
  "Liên kết": [["web", "Website", "url"], ["facebook", "Facebook", "url"], ["instagram", "Instagram", "url"]],
  "Tài khoản": [["owner", "Tên chủ quán", "text"], ["email", "Email liên hệ", "email"]],
};
const TABS = ["Doanh nghiệp", "Liên kết", "Phần thưởng", "Tài khoản", "Nhân viên", "Máy quét"];

export default function Settings({ card, setCard }: { card: Card; setCard: (c: Card) => void }) {
  const [s, setS] = useStored<S>("pawpass-settings", EMPTY);
  const [tab, setTab] = useState(TABS[0]);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(Array.from(new FormData(form), ([k, x]) => [k, String(x).trim()]));
    if (tab === "Phần thưởng") setCard({ ...card, reward: v.reward, total: Number(v.total), once: v.once === "1" });
    else if (tab === "Nhân viên") setS({ ...s, staff: [...s.staff, { name: v.name, role: v.role }] });
    else if (tab === "Máy quét") setS({ ...s, scanners: [...s.scanners, v.scanner] });
    else { setS({ ...s, values: { ...s.values, ...v } }); if (v.shop) setCard({ ...card, shop: v.shop }); }
    if (tab === "Nhân viên" || tab === "Máy quét") form.reset();
    toast.success("Đã lưu");
  };
  const items = tab === "Nhân viên" ? s.staff.map((p) => `${p.name} · ${p.role}`) : tab === "Máy quét" ? s.scanners : [];
  const remove = (i: number) => setS(tab === "Nhân viên" ? { ...s, staff: s.staff.filter((_, k) => k !== i) } : { ...s, scanners: s.scanners.filter((_, k) => k !== i) });

  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[13rem_minmax(0,36rem)]">
      <nav className="flex gap-1 overflow-x-auto rounded-2xl bg-white p-2 md:block">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} aria-current={t === tab} className="block shrink-0 whitespace-nowrap md:w-full rounded-xl px-4 py-2.5 text-left text-sm aria-[current=true]:bg-[#F4F4F3] aria-[current=true]:font-medium">{t}</button>)}</nav>
      {/* key buộc form nạp lại giá trị khi đổi mục hoặc khi dữ liệu đã tải xong */}
      <form key={tab + JSON.stringify([s.values, card.shop, card.reward, card.total, card.once])} onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-6">
        <h2 className="text-lg">{tab}</h2>
        {FORMS[tab]?.map(([k, label, type]) => <label key={k} className="block text-sm">{label}<input name={k} type={type} required={k === "shop"} defaultValue={k === "shop" ? card.shop : s.values[k] ?? ""} className={field} /></label>)}
        {tab === "Phần thưởng" && (<>
          <label className="block text-sm">Phần thưởng<input name="reward" required defaultValue={card.reward} className={field} /></label>
          <label className="block text-sm">Số tem để đổi quà<input name="total" type="number" min={3} max={12} required defaultValue={card.total} className={field} /></label>
          <label className="block text-sm">Sau khi đổi quà<select name="once" defaultValue={card.once ? "1" : "0"} className={field}><option value="0">Làm thẻ mới</option><option value="1">Thẻ hết hiệu lực</option></select></label>
        </>)}
        {tab === "Nhân viên" && (<>
          <label className="block text-sm">Tên nhân viên<input name="name" required className={field} /></label>
          <label className="block text-sm">Vai trò<select name="role" className={field}><option>Thu ngân</option><option>Quản lý</option></select></label>
        </>)}
        {tab === "Máy quét" && <label className="block text-sm">Tên máy quét<input name="scanner" required placeholder="Quầy chính" className={field} /></label>}
        <button className={main}>{tab === "Nhân viên" || tab === "Máy quét" ? "Thêm" : "Lưu thay đổi"}</button>
        {items.map((t, i) => <p key={t + i} className="flex items-center justify-between border-t border-[#ECE9E6] pt-3 text-sm">{t}<button type="button" onClick={() => remove(i)} className="text-red-600">Xoá</button></p>)}
      </form>
    </div>
  );
}
