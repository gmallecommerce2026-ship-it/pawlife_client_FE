"use client";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { StampCard, useStored, Card, DEMO, SEED } from "../shared";
import { JoinCard, JOIN, type JoinPage, type JoinData } from "../join-card";

type Member = { name: string; phone: string; stamps: number; email?: string; agree?: boolean; log?: string[]; used?: boolean };

export default function Page() {
  const [saved] = useStored<Card>("pawpass-card-v3", DEMO);
  const [stored] = useStored<JoinPage>("pawpass-join", JOIN);
  const [list, setList] = useStored<Member[]>("pawpass-customers-v2", SEED);
  const [query, setQuery] = useState<{ cfg: Partial<JoinPage>; shop?: string }>({ cfg: {} });
  const [me, setMe] = useState<Member & { pet: string }>();
  const [google, setGoogle] = useState(false);
  // Liên kết mang theo màu và chữ, để điện thoại của khách hiện đúng trang
  useEffect(() => {
    const q = new URLSearchParams(window.location.search), c = q.get("c"), t = q.get("t"), g = q.get("g");
    setQuery({ shop: q.get("s") ?? undefined, cfg: { ...(c && { color: c }), ...(t !== null && { title: t, noTitle: !t }), ...(g !== null && { tagline: g }) } });
  }, []);
  const cfg = { ...stored, ...query.cfg }, card = { ...saved, shop: query.shop ?? saved.shop };
  const join = (d: JoinData) => {
    const old = list.find((c) => c.phone.replace(/ /g, "") === d.phone);
    const m = old ?? { name: d.name, email: d.email, phone: d.phone, agree: d.agree, joined: Date.now(), last: Date.now(), stamps: 1, log: [`${new Date().toLocaleString("vi-VN")}: Đăng ký, tặng 1 tem`] };
    if (!old) setList([...list, m]);
    setMe({ ...m, pet: d.pet });
  };
  const wallet = (g: boolean) => { setGoogle(g); toast("Bản demo: chưa kết nối ví điện thoại"); };
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-10" style={{ background: cfg.color }}>
      <Toaster />
      {me ? (
        <div className="w-full max-w-[25rem] space-y-4 rounded-2xl bg-white p-5 text-center shadow-[0_1px_2px_rgba(16,24,40,.05),0_8px_24px_-16px_rgba(16,24,40,.18)]">
          <h1 className="text-2xl font-medium">Thẻ của {me.name} {me.used ? "đã hết hiệu lực" : "đã sẵn sàng"}</h1>
          <p>{me.used ? "Thẻ đã đổi quà. Cảm ơn bạn đã ghé quán." : <>Thẻ đang có {me.stamps} tem{me.pet && ` cho bé ${me.pet}`}.</>}</p>
          <div className="flex justify-center"><StampCard voided={me.used} google={google} name={me.name} card={card} filled={me.stamps} /></div>
          {!me.used && (<>
          <button onClick={() => wallet(false)} className="w-full rounded-xl bg-black py-3 font-medium text-white">Thêm vào Apple Wallet</button>
          <button onClick={() => wallet(true)} className="w-full rounded-xl border-2 border-black py-3 font-medium">Thêm vào Google Wallet</button>
          </>)}
        </div>
      ) : <JoinCard cfg={cfg} shop={card.shop} onSubmit={join} />}
    </main>
  );
}
