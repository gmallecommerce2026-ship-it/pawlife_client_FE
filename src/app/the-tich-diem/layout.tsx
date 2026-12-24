import Nav from "./nav";
import { Bricolage_Grotesque, Be_Vietnam_Pro } from "next/font/google";
const display = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], variable: "--f-display" });
const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "600", "800"] });
export const metadata = { title: "PawPass | Thẻ tích điểm trên điện thoại" };
const css = `.pp h1,.pp h2,.pp .num{font-family:var(--f-display),sans-serif;letter-spacing:-.01em}
@keyframes slam{from{transform:scale(2.2) rotate(-35deg);opacity:0}70%{transform:scale(.9)}}
@keyframes slide{to{transform:translateX(-50%)}}
.slam{animation:slam .45s ease-out backwards}.slide{animation:slide 30s linear infinite}.slide:hover{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.slam,.slide{animation:none}}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`pp ${display.variable} ${body.className} min-h-screen overflow-x-clip bg-[#F3F6F2] text-[#16324F]`}>
      <style>{css}</style>
      <Nav />
      {children}
    </div>
  );
}
