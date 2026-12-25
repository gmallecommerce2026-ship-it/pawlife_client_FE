"use client";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { Search, Download, SlidersHorizontal, Minus, Plus } from "lucide-react";
import { field } from "../shared";

export type Customer = { name: string; phone: string; stamps: number; log?: string[]; used?: boolean; email?: string; agree?: boolean; optOut?: boolean; joined?: number; last?: number };
const btn = "inline-flex items-center justify-center gap-2 rounded-xl border border-[#ECE9E6] bg-white px-4 py-2 text-sm font-medium disabled:opacity-40";
const main = btn + " !border-transparent !bg-[#16324F] text-white";

export default function Customers({ list, setList, total, once }: { list: Customer[]; setList: (l: Customer[]) => void; total: number; once?: boolean }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");
  const [phone, setPhone] = useState("");
  const [delta, setDelta] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const picked = list.find((c) => c.phone === phone);
  const have = picked ? Math.min(picked.stamps, total) : 0;

  const rows = list.filter((c) => (c.name + c.phone.replace(/ /g, "")).toLowerCase().includes(q.toLowerCase().trim()));
  if (sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  else if (sort === "stamps") rows.sort((a, b) => b.stamps - a.stamps);
  else rows.reverse();

  const open = (c: Customer) => { setPhone(c.phone); setDelta(c.stamps >= total ? -total : 1); dialog.current?.showModal(); };
  const confirm = () => {
    const redeem = delta === -total && have === total, end = redeem && !!once;
    const text = end ? "Đổi quà, thẻ hết hiệu lực" : redeem ? "Đổi quà, làm thẻ mới" : `${delta > 0 ? "Thêm" : "Bớt"} ${Math.abs(delta)} tem`;
    const entry = `${new Date().toLocaleString("vi-VN")}: ${text}`;
    setList(list.map((c) => (c.phone === phone ? { ...c, stamps: end ? total : have + delta, used: end || c.used, last: Date.now(), log: [entry, ...(c.log ?? [])] } : c)));
    dialog.current?.close();
    toast.success(`${text} cho ${picked!.name}`);
  };
  const exportCsv = () => {
    const csv = ["Khách,Điện thoại,Tem", ...rows.map((c) => `"${c.name}","${c.phone}",${Math.min(c.stamps, total)}`)].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = "khach-hang.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <label className="relative min-w-52 flex-1"><Search className="absolute left-3 top-4 size-4 opacity-50" /><input aria-label="Tìm khách" placeholder="Tìm tên hoặc số điện thoại" value={q} onChange={(e) => setQ(e.target.value)} className={field + " !pl-10"} /></label>
        <select aria-label="Sắp xếp" value={sort} onChange={(e) => setSort(e.target.value)} className={btn}><option value="new">Mới nhất</option><option value="name">Theo tên</option><option value="stamps">Nhiều tem nhất</option></select>
        <button className={btn} disabled={!rows.length} onClick={exportCsv}><Download className="size-4" />Xuất CSV</button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#ECE9E6] bg-white shadow-sm">
        <table className="w-full text-left text-sm max-sm:block">
          <thead className="border-b opacity-60 max-sm:hidden"><tr><th className="p-4">Khách</th><th>Điện thoại</th><th>Tiến độ</th><th className="p-4 text-right">Thao tác</th></tr></thead>
          <tbody className="max-sm:block">
            {rows.map((c) => (
              <tr key={c.phone} className="border-b last:border-0 hover:bg-[#16324F]/5 max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:gap-3 max-sm:p-4">
                <td className="p-4 font-medium max-sm:p-0 max-sm:text-base">{c.name}</td>
                <td className="whitespace-nowrap pr-3 max-sm:pr-0 max-sm:text-right max-sm:opacity-60">{c.phone}</td>
                <td><div className="flex items-center gap-2"><div className="h-2 w-24 rounded-full bg-black/10"><div className="h-2 rounded-full bg-[#16324F]" style={{ width: `${Math.min(c.stamps / total, 1) * 100}%` }} /></div><span className="whitespace-nowrap">{c.used ? "Hết hiệu lực" : c.stamps >= total ? "Đủ tem" : `${c.stamps}/${total}`}</span></div></td>
                <td className="p-4 text-right max-sm:p-0"><button className={btn} onClick={() => open(c)}><SlidersHorizontal className="size-4" />Điều chỉnh</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="p-10 text-center"><p>Không tìm thấy khách phù hợp.</p><button className={btn + " mt-3"} onClick={() => setQ("")}>Xoá tìm kiếm</button></div>}
      </div>

      <dialog ref={dialog} aria-label="Điều chỉnh tem" className="m-auto w-[min(92vw,26rem)] rounded-2xl p-6 text-[#2A2320] backdrop:bg-black/40">
        {picked && (
          <div className="space-y-4">
            <div><h2 className="text-xl font-semibold">{picked.name}</h2><p className="text-sm opacity-60">{picked.phone}</p></div>
            {picked.used ? <p role="status" className="rounded-2xl bg-red-50 p-4 font-medium text-red-700">Thẻ đã đổi quà và hết hiệu lực, không thể tích thêm.</p> : (<>
            <div className="flex items-center justify-between rounded-2xl bg-[#FCF3EC] p-4">
              <button className={btn} aria-label="Bớt tem" disabled={have + delta <= 0} onClick={() => setDelta(delta - 1)}><Minus className="size-4" /></button>
              <p className="text-center"><b className="text-3xl">{have + delta}/{total}</b><br /><span className="text-sm">Hiện có {have} tem</span></p>
              <button className={btn} aria-label="Thêm tem" disabled={have + delta >= total} onClick={() => setDelta(delta + 1)}><Plus className="size-4" /></button>
            </div>
            {have === total && <button className={btn + " w-full"} onClick={() => setDelta(-total)}>{once ? "Đổi quà và kết thúc thẻ" : "Đổi quà và làm thẻ mới"}</button>}
            {once && delta === -total && <p className="text-sm font-medium text-red-700">Sau khi xác nhận, thẻ này không dùng lại được.</p>}
            </>)}
            <div className="max-h-28 overflow-y-auto text-sm"><b>Lịch sử</b>{picked.log?.length ? picked.log.map((l, i) => <p key={i}>{l}</p>) : <p className="opacity-60">Chưa có lần điều chỉnh nào.</p>}</div>
            <div className="flex justify-end gap-2"><button className={btn} onClick={() => dialog.current?.close()}>Huỷ</button><button className={main} disabled={!delta || picked.used} onClick={confirm}>Xác nhận</button></div>
          </div>
        )}
      </dialog>
    </div>
  );
}
