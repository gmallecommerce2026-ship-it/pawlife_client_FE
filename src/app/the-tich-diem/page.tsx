"use client";
import Link from "next/link";
import { useState } from "react";
import { Check, X, PawPrint } from "lucide-react";
import { StampCard, DEMO } from "./shared";

const BRANDS = [["Mèo Mướp", "#D9622B"], ["Cún Spa", "#1F5C4A"], ["Boss Mart", "#2E4A9E"], ["Gâu Bakery", "#8C2F55"], ["Nhà Của Sen", "#2B1712"], ["Đuôi Xù", "#0F766E"]];
const cta = "inline-block rounded-full px-7 py-4 font-extrabold shadow-lg transition hover:-translate-y-0.5";

export default function Page() {
  const [n, setN] = useState(6);
  return (
    <main>
      <section className="bg-gradient-to-br from-[#E2482D] to-[#F28C4B] px-5 pb-32 pt-12 text-white [clip-path:polygon(0_0,100%_0,100%_92%,0_100%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <h1 className="text-6xl font-extrabold leading-[1.05] md:text-8xl">Khách quay lại, từng dấu chân một</h1>
            <p className="my-7 max-w-md text-lg">Thẻ tích điểm nằm sẵn trong Apple và Google Wallet cho quán thú cưng, spa và pet shop. Khách không cần tải app.</p>
            <Link href="/the-tich-diem/dang-ky" className={cta + " bg-white text-[#E2482D]"}>Dùng thử miễn phí tháng đầu</Link>
          </div>
          <div className="relative flex flex-col items-center gap-4">
            {[["-rotate-12 right-1/2", "#2B1712", "Boss Mart"], ["rotate-12 left-1/2", "#1F5C4A", "Cún Spa"]].map(([pos, color, shop]) => <div key={shop} inert className={`absolute top-10 hidden w-72 opacity-90 sm:block ${pos}`}><StampCard card={{ ...DEMO, color, shop }} filled={3} /></div>)}
            <div className="relative flex w-full justify-center"><StampCard filled={n} onStamp={() => setN(n >= 10 ? 0 : n + 1)} /></div>
            <p className="rounded-full bg-black/20 px-4 py-2 text-sm font-semibold">Chạm vào dải tem để đóng thử</p>
          </div>
        </div>
      </section>

      <div className="overflow-hidden py-10" aria-label="Ví dụ thẻ của nhiều quán">
        <div className="slide flex w-max">{[...BRANDS, ...BRANDS].map(([shop, color], i) => <div key={i} className="mr-5 w-56 rounded-3xl p-5 text-white shadow-xl" style={{ background: color }}><b className="num text-xl">{shop}</b><div className="mt-4 grid grid-cols-5 gap-2">{Array.from({ length: 10 }, (_, k) => <span key={k} className={`grid aspect-square place-items-center rounded-full ${k < 3 + (i % 5) ? "bg-white text-[#2B1712]" : "bg-white/20"}`}><PawPrint className="size-4" /></span>)}</div></div>)}</div>
      </div>

      <div className="mx-auto max-w-6xl space-y-24 px-5 py-14">
        <ol className="grid gap-6 md:grid-cols-3">
          {[["Thiết kế thẻ", "Chọn màu, biểu tượng tem và phần quà theo quán."], ["Khách quét mã", "Điền tên và số điện thoại, rồi nhận thẻ."], ["Đóng tem", "Nhân viên quét mã trên điện thoại khách."]].map(([t, d], i) => <li key={t} className="border-t-4 border-[#E2482D] pt-4"><span className="num text-6xl font-extrabold text-[#E2482D]">{i + 1}</span><h2 className="text-3xl font-bold">{t}</h2><p className="mt-2">{d}</p></li>)}
        </ol>
        <section className="grid gap-4 md:grid-cols-2">
          {([["Thẻ giấy", false, ["Dễ thất lạc", "Không biết khách là ai", "Khó mời khách quay lại"]], ["PawPass", true, ["Nằm sẵn trong điện thoại", "Lưu thông tin khách và thú cưng", "Gửi ưu đãi để mời khách quay lại"]]] as const).map(([t, good, items]) => <div key={t} className={`rounded-[32px] p-8 ${good ? "bg-[#E2482D] text-white shadow-2xl" : "border-2 border-dashed border-black/20"}`}><h2 className="text-4xl font-extrabold">{t}</h2>{items.map((x) => <p key={x} className="mt-4 flex gap-3">{good ? <Check /> : <X className="opacity-40" />}{x}</p>)}</div>)}
        </section>
        <section className="rounded-[32px] bg-[#2B1712] px-6 py-14 text-center text-white">
          <h2 className="text-6xl font-extrabold">199.000đ <span className="text-2xl">mỗi tháng</span></h2>
          <p className="mb-7 mt-2">Giá minh hoạ. Không giới hạn khách và tem.</p>
          <Link href="/the-tich-diem/quan-ly" className={cta + " bg-[#F28C4B] text-[#2B1712]"}>Tạo thẻ cho quán</Link>
        </section>
      </div>
    </main>
  );
}
