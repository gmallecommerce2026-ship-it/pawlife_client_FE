import { PawPrint } from "lucide-react";

export type JoinPage = { title: string; tagline: string; color: string; logo?: string; noTitle?: boolean };
export const JOIN: JoinPage = { title: "PawLife Rewards", tagline: "Đăng ký ngay để bắt đầu tích điểm!", color: "#EA9086" };
export type JoinData = { name: string; email: string; phone: string; pet: string; agree: boolean };
const input = "mt-1.5 w-full rounded-xl border border-[#ECE9E6] bg-white px-4 py-3 text-base font-normal outline-none focus:border-[#ECE9E6]0";

export function JoinCard({ cfg, shop, onSubmit }: { cfg: JoinPage; shop: string; onSubmit?: (d: JoinData) => void }) {
  const Req = () => <span className="text-red-500"> *</span>;
  return (
    <form className="w-full max-w-[25rem] space-y-4 rounded-2xl bg-white p-6 text-left text-sm font-semibold text-[#1f2430] shadow-[0_1px_2px_rgba(16,24,40,.05),0_8px_24px_-16px_rgba(16,24,40,.18)]"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget), v = (k: string) => String(f.get(k) ?? "").trim();
        const local = v("phone").replace(/\D/g, "").replace(/^0/, "");
        onSubmit?.({ name: v("name"), email: v("email"), pet: v("pet"), agree: f.has("agree"), phone: v("dial") === "+84" ? "0" + local : v("dial") + local });
      }}>
      <div className="text-center">
        {cfg.logo ? <img src={cfg.logo} alt={shop} className="mx-auto h-16 max-w-40 object-contain" /> : <span className="mx-auto grid size-16 place-items-center rounded-full text-white" style={{ background: cfg.color }}><PawPrint className="size-8" /></span>}
        {!cfg.noTitle && <h1 className="mt-4 text-2xl font-medium">{cfg.title}</h1>}
        <p className="mt-2 font-normal opacity-60">{cfg.tagline}</p>
      </div>
      <label className="block">Họ tên<Req /><input name="name" required autoComplete="name" placeholder="Nguyễn Minh Anh" className={input} /></label>
      <label className="block">Email<Req /><input name="email" type="email" required autoComplete="email" placeholder="ban@email.com" className={input} /></label>
      <label className="block">Số điện thoại<Req />
        <span className="flex gap-2">
          <select name="dial" aria-label="Mã quốc gia" className={input + " !w-28 !px-2"}><option value="+84">VN +84</option><option value="+61">AU +61</option><option value="+1">US +1</option></select>
          <input name="phone" type="tel" required pattern="[0-9 ]{8,12}" autoComplete="tel-national" placeholder="901 234 567" className={input} />
        </span>
      </label>
      <label className="block">Tên thú cưng<input name="pet" placeholder="Bông (không bắt buộc)" className={input} /></label>
      <label className="flex gap-2.5 font-normal"><input name="agree" type="checkbox" className="mt-0.5 size-4" style={{ accentColor: cfg.color }} />Tôi đồng ý nhận ưu đãi, quà tặng và tin mới từ {shop}</label>
      <button type={onSubmit ? "submit" : "button"} className="w-full rounded-xl py-3.5 text-base font-medium shadow-[0_1px_2px_rgba(16,24,40,.05),0_8px_24px_-16px_rgba(16,24,40,.18)] hover:brightness-105" style={{ background: cfg.color }}>Đăng ký</button>
      <p className="text-center text-xs font-normal opacity-50">Khi tiếp tục, bạn đồng ý với Điều khoản sử dụng và Chính sách bảo mật. Cung cấp bởi PawPass.</p>
    </form>
  );
}
