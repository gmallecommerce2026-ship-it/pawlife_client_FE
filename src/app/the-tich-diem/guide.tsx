"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// Hướng dẫn tự mở ở lần đầu vào trang. Đổi số trong KEY để mọi người thấy lại sau khi sửa nội dung.
const KEY = "pawpass-guide-seen-v1";
const STEPS = [
  ["Quán", "Đặt phần thưởng", "Bấm Đăng ký trên thanh menu, rồi nhập tên quán và món quà."],
  ["Quán", "Chọn số tem", "Chọn số lần ghé cần để đổi quà."],
  ["Quán", "Chọn màu", "Hai màu này dùng cho thẻ và trang đăng ký."],
  ["Quán", "Tải logo", "Có thể bỏ qua, rồi bấm Vào dashboard."],
  ["Quán", "Làm quen dashboard", "Làm lần lượt các việc trong mục Bắt đầu."],
  ["Quán", "Thiết kế thẻ", "Chỉnh logo, phần quà, số tem và màu. Xem trước ở bên phải."],
  ["Quán", "Lấy mã QR", "In biển đặt tại quầy hoặc gửi mã cho khách."],
  ["Quán", "Sửa trang đăng ký", "Đổi logo, tiêu đề, câu giới thiệu và màu."],
  ["Khách", "Đăng ký thẻ", "Quét mã, điền thông tin rồi bấm Đăng ký."],
  ["Khách", "Lưu thẻ", "Đưa mã QR cho quán để cộng tem. Thêm vào ví điện thoại đang là bản demo."],
] as const;
const btn = "rounded-full border border-[#16324F] px-5 py-2.5 text-sm font-semibold disabled:opacity-30";

export default function Guide() {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [who, title, text] = STEPS[i];
  const src = `/the-tich-diem/huong-dan/${String(i + 1).padStart(2, "0")}.webp`;

  const open = () => { setI(0); if (!ref.current?.open) ref.current?.showModal(); };
  const seen = () => { try { localStorage.setItem(KEY, "1"); } catch {} };

  useEffect(() => {
    try { if (localStorage.getItem(KEY)) return; } catch {}
    open();
  }, []);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [i]);

  return (
    <>
      <button type="button" onClick={open} className="mt-3 block w-full py-2 text-sm font-semibold underline underline-offset-4 sm:ml-4 sm:inline-block sm:w-auto">Xem hướng dẫn</button>
      <dialog ref={ref} data-guide onClose={seen} aria-labelledby="guide-title"
        onKeyDown={(e) => { if (e.key === "ArrowRight") setI((n) => Math.min(n + 1, STEPS.length - 1)); if (e.key === "ArrowLeft") setI((n) => Math.max(n - 1, 0)); }}
        className="m-auto w-[min(1100px,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] rounded-2xl bg-white p-0 text-left text-[#1D2433] backdrop:bg-black/60">
        <div className="flex max-h-[calc(100dvh-1.75rem)] flex-col">
          <header className="flex items-start justify-between gap-3 border-b border-black/10 px-4 py-3 md:px-6">
            <div aria-live="polite">
              <h2 id="guide-title" className="text-lg md:text-2xl">{who}: {title}</h2>
              <p className="text-sm">{text}</p>
            </div>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Đóng hướng dẫn" className="grid size-10 shrink-0 place-items-center rounded-full"><X className="size-5" /></button>
          </header>
          <div ref={body} className="min-h-0 flex-1 overflow-auto p-2 md:p-4">
            {/* Trên điện thoại chữ trong ảnh nhỏ, bấm vào ảnh để mở bản đầy đủ và phóng to */}
            <a href={src} target="_blank" rel="noreferrer" title="Mở ảnh lớn">
              <img key={src} src={src} alt={`${title}. ${text}`} className="mx-auto h-auto max-h-[62dvh] w-auto max-w-full" />
            </a>
            <p className="mt-2 text-center text-xs opacity-60 md:hidden">Chạm vào ảnh để phóng to</p>
          </div>
          <footer className="flex items-center justify-between gap-3 border-t border-black/10 px-4 py-3 md:px-6">
            <button type="button" className={btn} disabled={i === 0} onClick={() => setI(i - 1)}>Quay lại</button>
            <span className="text-sm tabular-nums">{i + 1}/{STEPS.length}</span>
            <button type="button" className={btn + " bg-[#16324F] text-white"} onClick={() => (i === STEPS.length - 1 ? ref.current?.close() : setI(i + 1))}>{i === STEPS.length - 1 ? "Bắt đầu" : "Tiếp"}</button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
