"use client";
import Link from "next/link";
import { useState } from "react";
import { StampCard, btn } from "./shared";

const steps = [["Thiết kế thẻ", "Chọn màu, số tem và phần quà theo quán của bạn."], ["Khách quét mã", "Điền tên, số điện thoại rồi lưu thẻ vào ví. Không cần tải app."], ["Đóng tem", "Nhân viên quét mã trên điện thoại khách, tem hiện ngay."]];

export default function Page() {
  const [n, setN] = useState(5);
  return (
    <main className="pb-20">
      <section className="bg-gradient-to-br from-[#E4702F] to-[#F09E5B] px-5"><div className="mx-auto grid max-w-6xl items-center gap-12 py-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-5xl font-black leading-[1.1] md:text-7xl">Thẻ tích điểm số cho Apple và Google Wallet</h1>
          <p className="my-6 max-w-md text-lg">Thẻ tích điểm nằm sẵn trong điện thoại, dành cho quán cà phê thú cưng, spa và pet shop.</p>
          <div className="flex flex-wrap items-center gap-5"><Link href="/the-tich-diem/dang-ky" className="rounded-full bg-white px-6 py-3 font-bold">Dùng thử miễn phí tháng đầu</Link><Link href="/the-tich-diem/quan-ly" className="font-bold underline">Xem trang quản lý</Link></div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <StampCard filled={n} onStamp={() => setN(n >= 10 ? 0 : n + 1)} />
          <p className="text-sm">Bấm vào hàng tem để đóng thử</p>
        </div>
      </div></section>
      <div className="mx-auto max-w-6xl px-5">
      <ol className="grid gap-8 border-t border-[#2A2320]/15 py-12 md:grid-cols-3">
        {steps.map(([t, d], i) => <li key={t}><h2 className="text-xl font-bold">{i + 1}. {t}</h2><p className="mt-2">{d}</p></li>)}
      </ol>
      <section className="grid gap-5 py-12 md:grid-cols-2">
        {[["Thẻ giấy", ["Dễ thất lạc", "Không biết khách là ai", "Khó mời khách quay lại"]], ["PawPass", ["Nằm sẵn trong điện thoại", "Lưu thông tin khách và thú cưng", "Gửi ưu đãi qua thông báo, SMS, email"]]].map(([t, l]) => (
          <div key={t as string} className="rounded-3xl border border-[#E4702F]/20 bg-white p-7"><h2 className="text-2xl font-black">{t}</h2><ul className="mt-3 list-disc space-y-2 pl-5">{(l as string[]).map((x) => <li key={x}>{x}</li>)}</ul></div>
        ))}
      </section>
      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#2A2320] p-8 text-white">
        <div><h2 className="text-3xl font-black">199.000đ mỗi tháng</h2><p>Giá minh hoạ. Không giới hạn khách và tem.</p></div>
        <Link href="/the-tich-diem/quan-ly" className={btn}>Tạo thẻ cho quán</Link>
      </section>
      <section className="py-12"><h2 className="mb-4 text-3xl font-black">Câu hỏi thường gặp</h2>
        {[["Khách có cần tải app không?", "Không. Thẻ được lưu vào ví trên điện thoại."], ["Có cần nối với máy tính tiền không?", "Không. Nhân viên quét mã để đóng tem."], ["Chọn được số tem không?", "Được, bạn đặt trong phần Thiết kế thẻ."]].map(([q, a]) => <details key={q} className="border-b py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2">{a}</p></details>)}
      </section>
      </div>
    </main>
  );
}
