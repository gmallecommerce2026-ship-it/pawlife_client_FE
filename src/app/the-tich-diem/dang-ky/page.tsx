"use client";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { StampCard, btn, field, useStored, Card, DEMO, SEED } from "../shared";

export default function Page() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pet, setPet] = useState("");
  const [done, setDone] = useState(false);
  const [card] = useStored<Card>("pawpass-card-v2", DEMO);
  const [list, setList] = useStored<{ name: string; phone: string; stamps: number; log?: string[] }[]>("pawpass-customers", SEED);
  const found = list.find((c) => c.phone.replace(/ /g, "") === phone);
  const join = () => {
    if (!found) setList([...list, { name, phone, stamps: 1, log: [`${new Date().toLocaleString("vi-VN")}: Đăng ký, tặng 1 tem`] }]);
    setDone(true);
  };
  const [google, setGoogle] = useState(false);
  const wallet = (g: boolean) => (setGoogle(g), toast("Bản demo: chưa kết nối ví điện thoại"));
  return (
    <main className="mx-auto grid max-w-4xl items-start gap-10 px-5 py-10 md:grid-cols-2">
      <Toaster />
      {done ? (
        <div className="space-y-4">
          <h1 className="text-4xl font-black">Thẻ của {name} đã sẵn sàng</h1>
          <p>Thẻ đang có {found?.stamps ?? 1} tem{pet && ` cho bé ${pet}`}.</p>
          <button onClick={() => wallet(false)} className="w-full rounded-full bg-black py-3 font-bold text-white">Thêm vào Apple Wallet</button>
          <button onClick={() => wallet(true)} className="w-full rounded-full border-2 border-black py-3 font-bold">Thêm vào Google Wallet</button>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); join(); }}>
          <h1 className="text-4xl font-black">Nhận thẻ {card.shop}</h1>
          <label className="block font-semibold">Tên của bạn<input required value={name} onChange={(e) => setName(e.target.value)} className={field} /></label>
          <label className="block font-semibold">Số điện thoại<input required type="tel" pattern="0[0-9]{9}" title="10 số, bắt đầu bằng 0" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} /></label>
          <label className="block font-semibold">Tên thú cưng (không bắt buộc)<input value={pet} onChange={(e) => setPet(e.target.value)} className={field} /></label>
          <label className="flex gap-2 text-sm"><input type="checkbox" />Tôi muốn nhận ưu đãi từ quán</label>
          <button className={btn + " w-full"}>Tạo thẻ</button>
        </form>
      )}
      <div className="flex justify-center"><StampCard google={google} name={name || "Tên của bạn"} card={card} filled={done ? (found?.stamps ?? 1) : 0} /></div>
    </main>
  );
}
