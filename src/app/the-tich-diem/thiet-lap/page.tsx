"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { field, DEMO } from "../shared";

const TITLES = [["Thiết lập phần thưởng", "Khách của bạn sẽ nhận được gì?"], ["Cần bao nhiêu tem để nhận quà?", "Chọn mốc phù hợp với khách của quán."], ["Màu thương hiệu của quán", "Hai màu này dùng cho thẻ và trang đăng ký."], ["Tải logo của quán", "Mỗi logo dùng cho một loại thẻ. Có thể bỏ qua."]];

// Thu nhỏ ảnh để vừa bộ nhớ trình duyệt
const shrink = (file: File) => new Promise<{ url: string; ratio: number }>((ok, fail) => {
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 480 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    ok({ url: c.toDataURL("image/png"), ratio: img.width / img.height });
    URL.revokeObjectURL(img.src);
  };
  img.onerror = fail;
  img.src = URL.createObjectURL(file);
});

export default function Page() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ shop: "", industry: "Quán cà phê", item: "", cost: "", total: 9, primary: "#EA9086", secondary: "#E8E6D4", wide: "", square: "" });
  const set = (p: Partial<typeof d>) => setD({ ...d, ...p });

  const finish = () => {
    try {
      const card = { ...DEMO, shop: d.shop.trim(), reward: d.item.trim() + " miễn phí", total: d.total, color: d.secondary, strip: d.primary, label: undefined, logo: d.wide || d.square || undefined, logoSquare: d.square || undefined };
      localStorage.setItem("pawpass-card-v3", JSON.stringify(card));
      localStorage.setItem("pawpass-join", JSON.stringify({ title: card.shop + " Rewards", tagline: "Đăng ký ngay để bắt đầu tích điểm!", color: d.primary, logo: d.square || d.wide || undefined }));
      localStorage.setItem("pawpass-settings", JSON.stringify({ values: { industry: d.industry, cost: d.cost }, staff: [], scanners: [] }));
      localStorage.setItem("pawpass-onboarded", "1");
      router.push("/the-tich-diem/quan-ly");
    } catch { toast.error("Không lưu được. Hãy thử logo nhỏ hơn hoặc tắt chế độ ẩn danh."); }
  };
  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0 && (!d.shop.trim() || !d.item.trim())) return toast.error("Nhập tên quán và món quà");
    if (step === 2 && ![d.primary, d.secondary].every((c) => /^#[0-9a-f]{6}$/i.test(c))) return toast.error("Mã màu cần có dạng #RRGGBB");
    if (step === 3) finish(); else setStep(step + 1);
  };
  const upload = async (key: "wide" | "square", file?: File) => {
    if (!file) return;
    try {
      const { url, ratio } = await shrink(file);
      if (key === "wide" && ratio < 1.5) return toast.error("Logo ngang cần rộng ít nhất 1,5 lần chiều cao");
      if (key === "square" && Math.abs(ratio - 1) > 0.1) return toast.error("Logo này cần hình vuông");
      set({ [key]: url });
    } catch { toast.error("Không đọc được ảnh"); }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-[#16324F] to-[#3A6A99] p-4">
      <Toaster />
      <form onSubmit={next} className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="p-7">
          <p className="flex justify-between text-xs"><span className="uppercase tracking-wider text-[#16324F]">Bước {step + 1} / 4</span><span className="opacity-50">{(step + 1) * 25}%</span></p>
          <progress value={step + 1} max={4} aria-label="Tiến độ" className="mt-2 block h-1 w-full accent-[#16324F]" />
          <h1 className="mt-6 text-2xl">{TITLES[step][0]}</h1>
          <p className="mb-6 mt-1 text-sm opacity-60">{TITLES[step][1]}</p>
          {step === 0 && (
            <div className="space-y-4 text-sm">
              <label className="block">Tên quán<input autoFocus maxLength={30} className={field} value={d.shop} onChange={(e) => set({ shop: e.target.value })} placeholder="PawLife" /></label>
              <label className="block">Ngành nghề<select className={field} value={d.industry} onChange={(e) => set({ industry: e.target.value })}>{["Quán cà phê", "Pet shop", "Spa thú cưng", "Phòng khám thú y", "Tiệm bánh", "Khác"].map((x) => <option key={x}>{x}</option>)}</select></label>
              <label className="block">Món quà miễn phí<input maxLength={24} className={field} value={d.item} onChange={(e) => set({ item: e.target.value })} placeholder="1 ly cà phê" /></label>
              <label className="block">Giá trị ước tính (đồng)<input type="number" min={0} className={field} value={d.cost} onChange={(e) => set({ cost: e.target.value })} placeholder="35000" /><span className="text-xs opacity-50">Dùng để ước tính chi phí và doanh thu.</span></label>
            </div>
          )}
          {step === 1 && (<>
            <div className="grid grid-cols-5 gap-2">{[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => <button type="button" key={n} aria-pressed={n === d.total} onClick={() => set({ total: n })} className="rounded-xl border border-[#ECE9E6] py-3 aria-pressed:border-[#16324F] aria-pressed:bg-[#16324F] aria-pressed:text-white">{n}</button>)}</div>
            <p className="mt-5 rounded-2xl bg-emerald-50 p-5 text-center text-sm text-emerald-900">Khách nhận<b className="block text-lg">{d.item} 🎉</b>sau khi tích đủ {d.total} tem</p>
          </>)}
          {step === 2 && (<div className="space-y-4 text-sm">
            {([["Màu chính", "primary"], ["Màu phụ", "secondary"]] as const).map(([l, k]) => <label key={k} className="block">{l}<span className="mt-1 flex gap-2"><input type="color" aria-label={l} value={/^#[0-9a-f]{6}$/i.test(d[k]) ? d[k] : "#000000"} onChange={(e) => set({ [k]: e.target.value })} className="size-12 shrink-0 cursor-pointer" /><input maxLength={7} className={field + " font-mono"} value={d[k]} onChange={(e) => set({ [k]: e.target.value })} /></span></label>)}
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl text-center text-xs" aria-hidden><span className="py-8" style={{ background: d.primary }}>CHÍNH</span><span className="py-8" style={{ background: d.secondary }}>PHỤ</span></div>
          </div>)}
          {step === 3 && (<div className="space-y-4 text-sm">
            {([["Logo ngang (thẻ Apple)", "PNG nền trong, rộng ít nhất 1,5 lần cao", "wide"], ["Logo vuông (thẻ Google, trang đăng ký)", "JPG hoặc PNG vuông", "square"]] as const).map(([l, hint, k]) => (
              <div key={k}><p>{l}<span className="block text-xs opacity-50">{hint}</span></p>
                {d[k] ? <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#ECE9E6] p-3"><img src={d[k]} alt={l} className="h-14 max-w-32 object-contain" /><span className="flex-1 text-emerald-700">Sẵn sàng</span><button type="button" aria-label={"Xoá " + l} onClick={() => set({ [k]: "" })}><X className="size-4" /></button></div>
                  : <input type="file" accept="image/png,image/jpeg" aria-label={l} className={field + " mt-2"} onChange={(e) => upload(k, e.target.files?.[0])} />}
              </div>
            ))}
          </div>)}
        </div>
        <div className="flex justify-between border-t border-[#ECE9E6] p-4">
          <button type="button" disabled={!step} onClick={() => setStep(step - 1)} className="flex items-center gap-2 px-3 text-sm disabled:opacity-30"><ArrowLeft className="size-4" />Quay lại</button>
          <button className="flex items-center gap-2 rounded-xl bg-[#16324F] px-5 py-3 text-sm text-white">{step === 3 ? "Vào dashboard" : <>Tiếp tục<ArrowRight className="size-4" /></>}</button>
        </div>
      </form>
    </main>
  );
}
