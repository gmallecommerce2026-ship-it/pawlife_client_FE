"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { QRCodeSVG } from "qrcode.react";
import { Gift } from "lucide-react";
import { field, useStored } from "../shared";

type G = { code: string; name: string; phone: string; value: number; left: number; expires: string; voided?: boolean; log: string[] };
const box = "rounded-2xl bg-white p-6";
const main = "rounded-xl bg-[#16324F] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40";
const ghost = "rounded-xl border border-[#ECE9E6] bg-white px-4 py-2.5 text-sm disabled:opacity-40";
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
const now = () => new Date().toLocaleString("vi-VN");
const today = () => new Date().toLocaleDateString("en-CA");
const status = (g: G) => (g.voided ? "Đã huỷ" : g.left === 0 ? "Đã dùng hết" : g.expires < today() ? "Hết hạn" : "Còn hiệu lực");

export default function Gifts({ shop }: { shop: string }) {
  const [list, setList] = useStored<G[]>("pawpass-gifts", []);
  const [value, setValue] = useState(200000);
  const [code, setCode] = useState("");
  const [amount, setAmount] = useState("");
  const [q, setQ] = useState("");
  const picked = list.find((g) => g.code === code);
  const usable = picked && status(picked) === "Còn hiệu lực";
  const update = (g: G) => setList(list.map((x) => (x.code === g.code ? g : x)));

  const issue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget), v = (k: string) => String(f.get(k)).trim();
    const id = "GC-" + Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
    setList([{ code: id, name: v("name"), phone: v("phone"), value, left: value, expires: v("expires"), log: [`${now()}: Phát hành ${vnd(value)}`] }, ...list]);
    setCode(id); e.currentTarget.reset(); toast.success("Đã tạo thẻ " + id);
  };
  const redeem = () => {
    const n = Number(amount);
    if (!picked || !Number.isInteger(n) || n <= 0 || n > picked.left) return toast.error("Số tiền không hợp lệ");
    update({ ...picked, left: picked.left - n, log: [`${now()}: Trừ ${vnd(n)}, còn ${vnd(picked.left - n)}`, ...picked.log] });
    setAmount(""); toast.success("Đã trừ " + vnd(n));
  };
  const rows = list.filter((g) => (g.code + g.name + g.phone).toLowerCase().includes(q.toLowerCase().trim()));

  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-4">
        <form onSubmit={issue} className={box + " space-y-4"}>
          <h2 className="text-lg">Phát hành thẻ quà tặng</h2>
          <div className="flex flex-wrap gap-2">{[100000, 200000, 500000].map((v) => <button type="button" key={v} aria-pressed={v === value} onClick={() => setValue(v)} className={ghost + " aria-pressed:!border-[#16324F] aria-pressed:ring-1 aria-pressed:ring-[#16324F]"}>{vnd(v)}</button>)}
            <input type="number" min={10000} step={1000} required aria-label="Mệnh giá khác" value={value || ""} onChange={(e) => setValue(+e.target.value)} className={field + " !w-40 !py-2"} /></div>
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="text-sm">Người nhận<input name="name" required className={field} /></label>
            <label className="text-sm">Số điện thoại<input name="phone" type="tel" required className={field} /></label>
            <label className="text-sm">Hạn dùng<input name="expires" type="date" required min={today()} className={field} /></label>
          </div>
          <button className={main}>Đã thu tiền, tạo thẻ</button>
        </form>
        <div className={box}>
          <input aria-label="Tìm thẻ" placeholder="Tìm mã, tên hoặc số điện thoại" value={q} onChange={(e) => setQ(e.target.value)} className={field} />
          {rows.map((g) => <button key={g.code} onClick={() => { setCode(g.code); setAmount(""); }} aria-pressed={g.code === code} className="flex w-full items-center justify-between gap-3 border-b border-[#ECE9E6] px-2 py-3 text-left text-sm last:border-0 aria-pressed:bg-[#F4F4F3]"><span><b className="font-medium">{g.name}</b><span className="block font-mono text-xs opacity-60">{g.code}</span></span><span className="text-right">{vnd(g.left)}<span className="block text-xs opacity-60">{status(g)}</span></span></button>)}
          {!rows.length && <p className="pt-4 text-sm opacity-60">{list.length ? "Không tìm thấy thẻ." : "Chưa có thẻ nào. Tạo thẻ đầu tiên ở phía trên."}</p>}
        </div>
      </div>
      <aside className={box + " space-y-4"}>
        {!picked ? <p className="text-sm opacity-60">Chọn một thẻ để xem mã QR và trừ tiền.</p> : (<>
          <div className="rounded-2xl bg-gradient-to-br from-[#16324F] to-[#3A6A99] p-5 text-white">
            <p className="flex justify-between text-sm"><span>{shop}</span><Gift className="size-5" /></p>
            <p className="mt-6 text-3xl">{vnd(picked.left)}</p><p className="text-xs opacity-70">trên {vnd(picked.value)}, hạn {new Date(picked.expires).toLocaleDateString("vi-VN")}</p>
            <div className="mx-auto mt-4 w-fit rounded-xl bg-white p-3"><QRCodeSVG value={picked.code} size={120} /></div>
            <p className="mt-2 text-center font-mono text-sm">{picked.code}</p>
          </div>
          <p className="text-sm">{status(picked)}</p>
          <div className="flex gap-2"><input type="number" aria-label="Số tiền trừ" placeholder="Số tiền" value={amount} disabled={!usable} onChange={(e) => setAmount(e.target.value)} className={field} /><button onClick={redeem} disabled={!usable || !amount} className={main}>Trừ</button></div>
          <div className="flex gap-2">
            <button className={ghost} onClick={() => navigator.clipboard.writeText(`Thẻ quà tặng ${shop}: ${picked.code}, số dư ${vnd(picked.left)}`).then(() => toast.success("Đã chép"), () => toast.error("Không chép được"))}>Chép để gửi</button>
            <button className={ghost + " text-red-600"} disabled={!usable} onClick={() => { update({ ...picked, voided: true, log: [`${now()}: Huỷ thẻ`, ...picked.log] }); toast.success("Đã huỷ thẻ"); }}>Huỷ thẻ</button>
          </div>
          <div className="max-h-40 overflow-y-auto text-xs opacity-70">{picked.log.map((l, i) => <p key={i}>{l}</p>)}</div>
        </>)}
      </aside>
    </div>
  );
}
