"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Users, UserPlus, Crown, Target, Clock, Moon, UserMinus, Send, History, BellRing, ShieldCheck, Ban, ChevronRight, ArrowLeft, type LucideIcon } from "lucide-react";
import { field, useStored } from "../shared";
import type { Customer } from "./customers";

type Msg = { id: number; title: string; body: string; seg: string; status: "Nháp" | "Đã lên lịch" | "Đã gửi"; at: number; when?: string; to: string[] };
type Seg = { name: string; min: number; max: number };
type Box = { msgs: Msg[]; segs: Seg[]; tests: string[] };
const DAY = 864e5;
const main = "rounded-xl bg-[#16324F] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40";
const ghost = "rounded-xl border border-[#ECE9E6] bg-white px-4 py-2.5 text-sm disabled:opacity-40";
const card = "rounded-2xl bg-white p-6";

export default function Marketing({ mode, list, setList, total, shop }: { mode: "push" | "email"; list: Customer[]; setList: (l: Customer[]) => void; total: number; shop: string }) {
  const push = mode === "push";
  const [data, setData] = useStored<Box>("pawpass-mk-" + mode, { msgs: [], segs: [], tests: [] });
  const [view, setView] = useState("");
  const [draft, setDraft] = useState({ id: 0, title: "", body: "", seg: "Đã đồng ý", when: "" });

  const opted = list.filter((c) => c.agree && !c.optOut && (push || c.email));
  const vip = [...opted].sort((a, b) => b.stamps - a.stamps).slice(0, Math.ceil(opted.length / 10));
  const cooling = new Set(data.msgs.filter((m) => m.status === "Đã gửi" && Date.now() - m.at < 3 * DAY).flatMap((m) => m.to));
  const built: [string, string, LucideIcon, string, Customer[]][] = [
    ["Đã đồng ý", "Đồng ý nhận tin", Users, "#FDF0EE", opted],
    ["Khách mới", "Tham gia trong 30 ngày", UserPlus, "#EAF8F2", opted.filter((c) => c.joined && Date.now() - c.joined < 30 * DAY)],
    ["VIP", "10% nhiều tem nhất", Crown, "#FFF6E0", vip],
    ["Sắp được quà", "Còn 1 đến 2 tem", Target, "#FBEFFD", opted.filter((c) => !c.used && total - c.stamps >= 1 && total - c.stamps <= 2)],
    ["Lâu chưa ghé", "Không hoạt động 60+ ngày", Clock, "#EAF5FD", opted.filter((c) => c.last && Date.now() - c.last > 60 * DAY)],
    push ? ["Đang chờ", "Đã nhận tin trong 72 giờ", Moon, "#F1F2F4", opted.filter((c) => cooling.has(c.phone))]
      : ["Chưa đổi quà", "Tham gia nhưng chưa đổi", UserMinus, "#F1F2F4", opted.filter((c) => !c.log?.some((l) => l.includes("Đổi quà")))],
  ];
  const segments: [string, Customer[]][] = [...built.map((b) => [b[0], b[4]] as [string, Customer[]]), ...data.segs.map((s) => [s.name, opted.filter((c) => c.stamps >= s.min && c.stamps <= s.max)] as [string, Customer[]])];
  const audience = (segments.find((s) => s[0] === draft.seg)?.[1] ?? []).filter((c) => !push || !cooling.has(c.phone));
  const sentToday = data.msgs.filter((m) => m.status === "Đã gửi" && new Date(m.at).toDateString() === new Date().toDateString()).length;
  const blocked = !push && sentToday >= 2;

  const save = (status: Msg["status"]) => {
    if (!draft.title.trim() || !draft.body.trim()) return toast.error("Nhập tiêu đề và nội dung");
    if (status === "Đã lên lịch" && !(new Date(draft.when).getTime() > Date.now())) return toast.error("Chọn thời điểm trong tương lai");
    const msg: Msg = { ...draft, id: draft.id || Date.now(), status, at: Date.now(), to: status === "Đã gửi" ? audience.map((c) => c.phone) : [] };
    setData({ ...data, msgs: [msg, ...data.msgs.filter((m) => m.id !== msg.id)] });
    if (status === "Đã gửi" && !push) window.location.href = `mailto:?bcc=${audience.map((c) => encodeURIComponent(c.email!)).join(",")}&subject=${encodeURIComponent(draft.title)}&body=${encodeURIComponent(draft.body + "\n\n" + shop)}`;
    toast.success(status === "Đã gửi" ? (push ? "Đã ghi nhận (demo, chưa đẩy tới máy khách)" : "Đã mở ứng dụng email, hãy bấm gửi") : "Đã lưu: " + status);
    setDraft({ ...draft, id: 0, title: "", body: "", when: "" }); setView("history");
  };
  const compose = (seg: string) => { setDraft({ ...draft, seg }); setView("send"); };

  const rows: [string, string, string, LucideIcon][] = [
    ["send", push ? "Gửi thông báo" : "Gửi chiến dịch", "Tin mới, mẫu soạn sẵn và lên lịch", Send],
    ["history", "Lịch sử", "Tin đã gửi, đã lên lịch và bản nháp", History],
    ["segments", "Nhóm khách", "Nhóm có sẵn hoặc tự tạo", Users],
    push ? ["tests", "Thẻ thử", `${data.tests.length}/5 khách`, BellRing] : ["optout", "Từ chối nhận", "Quản lý khách ngừng nhận email", Ban],
    ["rules", "Quy định gửi tin", "Để khách không thấy phiền", ShieldCheck],
  ];

  if (!view) return (
    <div className="space-y-4">
      {!push && <p className="flex items-baseline gap-2 rounded-2xl bg-gradient-to-r from-[#F4A261] to-[#FAD7A0] px-6 py-4 text-sm text-[#3D2200]"><b className="text-2xl">{Math.max(2 - sentToday, 0)}</b>trên 2 chiến dịch còn lại hôm nay</p>}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        {built.map(([name, hint, Icon, tint, who]) => (
          <button key={name} onClick={() => compose(name)} disabled={name === "Đang chờ"} className="rounded-2xl border border-[#ECE9E6] p-5 text-left transition-shadow hover:shadow-md disabled:hover:shadow-none" style={{ background: `linear-gradient(135deg, ${tint}, #fff 75%)` }}>
            <Icon className="size-5 opacity-70" /><span className="mt-3 block text-xs uppercase opacity-60">{name}</span><span className="block text-3xl">{who.length}</span><span className="text-xs opacity-60">{hint}</span>
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#ECE9E6] bg-white">{rows.map(([id, title, desc, Icon]) => <button key={id} onClick={() => setView(id)} className="flex w-full items-center gap-4 border-b border-[#ECE9E6] p-4 text-left last:border-0 hover:bg-[#FAFAF9]"><span className="grid size-11 place-items-center rounded-xl bg-[#F4F4F3]"><Icon className="size-5" /></span><span className="flex-1">{title}<span className="block text-sm opacity-60">{desc}</span></span><ChevronRight className="size-4 opacity-50" /></button>)}</div>
    </div>
  );

  return (
    <div className="max-w-4xl space-y-4">
      <button onClick={() => setView("")} className="flex items-center gap-2 text-sm"><ArrowLeft className="size-4" />{rows.find((r) => r[0] === view)?.[1]}</button>
      {view === "send" && (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className={card + " space-y-3"}>
            <div className="flex flex-wrap gap-2">{[["Sắp đủ tem", "Bạn sắp nhận quà rồi! Ghé quán để tích nốt tem nhé."], ["Lâu chưa gặp", "Lâu rồi chưa gặp boss. Ghé quán tuần này nhé!"], ["Ưu đãi hôm nay", "Hôm nay quán có ưu đãi cho thành viên."]].map(([t, b]) => <button key={t} className={ghost} onClick={() => setDraft({ ...draft, title: t, body: b })}>{t}</button>)}</div>
            <label className="block text-sm">Gửi tới<select className={field} value={draft.seg} onChange={(e) => setDraft({ ...draft, seg: e.target.value })}>{segments.filter((s) => s[0] !== "Đang chờ").map(([n, w]) => <option key={n} value={n}>{n} ({w.length})</option>)}</select></label>
            <label className="block text-sm">Tiêu đề<input maxLength={push ? 40 : 90} className={field} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
            <label className="block text-sm">Nội dung ({draft.body.length}/{push ? 160 : 1000})<textarea rows={push ? 3 : 7} maxLength={push ? 160 : 1000} className={field} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} /></label>
            <label className="block text-sm">Lên lịch (không bắt buộc)<input type="datetime-local" className={field} value={draft.when} onChange={(e) => setDraft({ ...draft, when: e.target.value })} /></label>
            <div className="flex flex-wrap gap-2">
              <button className={main} disabled={!audience.length || blocked} onClick={() => save(draft.when ? "Đã lên lịch" : "Đã gửi")}>{draft.when ? "Lên lịch" : `Gửi ${audience.length} khách`}</button>
              <button className={ghost} onClick={() => save("Nháp")}>Lưu nháp</button>
              {push && <button className={ghost} disabled={!data.tests.length} onClick={() => toast(`Gửi thử (demo) tới ${data.tests.length} thẻ`)}>Gửi thử</button>}
            </div>
            {blocked && <p className="text-sm text-rose-600">Đã hết lượt gửi hôm nay.</p>}
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#F5B7A5] to-[#8FA8D8] p-5" aria-label="Xem trước"><p className="py-8 text-center text-5xl font-light text-white">9:41</p><div className="rounded-2xl bg-white/90 p-4 text-sm"><p className="text-xs opacity-60">{shop} · bây giờ</p><b className="font-medium">{draft.title || "Tiêu đề"}</b><p className="whitespace-pre-wrap break-words">{draft.body || "Nội dung tin nhắn"}</p></div></div>
        </div>
      )}
      {view === "history" && <div className={card}>{data.msgs.map((m) => <div key={m.id} className="flex flex-wrap items-center gap-3 border-b border-[#ECE9E6] py-3 text-sm last:border-0"><div className="min-w-0 flex-1"><b className="font-medium">{m.title}</b><p className="opacity-60">{m.status} · {m.seg} · {new Date(m.status === "Đã lên lịch" ? m.when! : m.at).toLocaleString("vi-VN")}{m.status === "Đã gửi" && ` · ${m.to.length} khách`}</p></div><button className={ghost} onClick={() => { setDraft({ id: m.status === "Đã gửi" ? 0 : m.id, title: m.title, body: m.body, seg: m.seg, when: m.when ?? "" }); setView("send"); }}>{m.status === "Đã gửi" ? "Dùng lại" : "Sửa"}</button>{m.status !== "Đã gửi" && <button className="text-rose-600" onClick={() => setData({ ...data, msgs: data.msgs.filter((x) => x.id !== m.id) })}>Xoá</button>}</div>)}{!data.msgs.length && <p className="text-sm opacity-60">Chưa có tin nào.</p>}</div>}
      {view === "segments" && (
        <div className={card + " space-y-3"}>
          {segments.map(([n, w], i) => <div key={n} className="flex items-center gap-3 text-sm"><span className="flex-1">{n} · {w.length} khách</span><button className={ghost} onClick={() => compose(n)} disabled={n === "Đang chờ"}>Soạn tin</button>{i >= built.length && <button className="text-rose-600" onClick={() => setData({ ...data, segs: data.segs.filter((s) => s.name !== n) })}>Xoá</button>}</div>)}
          <form className="grid gap-2 border-t border-[#ECE9E6] pt-4 sm:grid-cols-4" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget), s = { name: String(f.get("name")).trim(), min: Number(f.get("min")), max: Number(f.get("max")) }; if (!s.name || s.min > s.max || segments.some((x) => x[0] === s.name)) return toast.error("Tên trùng hoặc khoảng tem không hợp lệ"); setData({ ...data, segs: [...data.segs, s] }); e.currentTarget.reset(); }}>
            <input name="name" required placeholder="Tên nhóm mới" aria-label="Tên nhóm" className={field} /><input name="min" type="number" required min={0} placeholder="Từ (tem)" aria-label="Từ số tem" className={field} /><input name="max" type="number" required min={0} placeholder="Đến (tem)" aria-label="Đến số tem" className={field} /><button className={main}>Tạo nhóm</button>
          </form>
        </div>
      )}
      {view === "tests" && <div className={card + " space-y-3 text-sm"}>{list.map((c) => { const on = data.tests.includes(c.phone); return <label key={c.phone} className="flex items-center gap-3"><input type="checkbox" checked={on} disabled={!on && data.tests.length >= 5} onChange={() => setData({ ...data, tests: on ? data.tests.filter((p) => p !== c.phone) : [...data.tests, c.phone] })} />{c.name} · {c.phone}</label>; })}</div>}
      {view === "optout" && <div className={card}>{list.filter((c) => c.agree).map((c) => <div key={c.phone} className="flex items-center gap-3 border-b border-[#ECE9E6] py-3 text-sm last:border-0"><span className="flex-1">{c.name} · {c.email ?? "chưa có email"}<span className="block opacity-60">{c.optOut ? "Đã từ chối" : "Đang nhận tin"}</span></span><button className={ghost} onClick={() => setList(list.map((x) => (x.phone === c.phone ? { ...x, optOut: !c.optOut } : x)))}>{c.optOut ? "Nhận lại (khi khách yêu cầu)" : "Ngừng gửi"}</button></div>)}</div>}
      {view === "rules" && <ul className={card + " list-disc space-y-2 pl-10 text-sm"}><li>Chỉ gửi cho khách đã đồng ý nhận tin.</li><li>{push ? "Mỗi khách nhận tối đa một thông báo trong 72 giờ." : "Tối đa 2 chiến dịch email mỗi ngày."}</li><li>Nói rõ ưu đãi và hạn áp dụng, không giật tít.</li><li>Ngừng gửi ngay khi khách yêu cầu.</li></ul>}
    </div>
  );
}
