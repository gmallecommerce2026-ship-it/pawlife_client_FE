"use client";
import Link from "next/link";
import { useState } from "react";
import { StampCard, btn } from "./shared";

const steps = [["Thiết kế thẻ", "Chọn màu, số tem và phần quà theo quán của bạn."], ["Khách quét mã", "Điền tên, số điện thoại rồi lưu thẻ vào ví. Không cần tải app."], ["Đóng tem", "Nhân viên quét mã trên điện thoại khách, tem hiện ngay."]];

export default function Page() {
  const [n, setN] = useState(5);
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20">
      <section className="grid items-center gap-12 py-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-5xl font-black leading-[1.1] md:text-7xl">Khách quay lại, mỗi lần một dấu chân</h1>
          <p className="my-6 max-w-md text-lg">Thẻ tích điểm nằm sẵn trong điện thoại, dành cho quán cà phê thú cưng, spa và pet shop.</p>
          <div className="flex flex-wrap items-center gap-5"><Link href="/the-tich-diem/dang-ky" className={btn}>Nhận thẻ thử</Link><Link href="/the-tich-diem/quan-ly" className="font-bold underline">Xem trang quản lý</Link></div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <StampCard filled={n} onStamp={() => setN(n >= 8 ? 0 : n + 1)} />
          <p className="text-sm">Bấm vào hàng tem để đóng thử</p>
        </div>
      </section>
      <ol className="grid gap-8 border-t border-[#12372E]/15 py-12 md:grid-cols-3">
        {steps.map(([t, d], i) => <li key={t}><h2 className="text-xl font-bold">{i + 1}. {t}</h2><p className="mt-2">{d}</p></li>)}
      </ol>
      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#12372E] p-8 text-white">
        <div><h2 className="text-3xl font-black">199.000đ mỗi tháng</h2><p>Giá minh hoạ. Không giới hạn khách và tem.</p></div>
        <Link href="/the-tich-diem/quan-ly" className={btn}>Tạo thẻ cho quán</Link>
      </section>
    </main>
  );
}
