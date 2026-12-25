import Nav from "./nav";
import "./wireframe.css";
import { Plus_Jakarta_Sans } from "next/font/google";
const body = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"] });
export const metadata = { title: "PawPass | Thẻ tích điểm trên điện thoại" };
const css = `.pp{color:#1D2433}.pp .rounded-2xl.bg-white{border:1px solid #ECE9E6;box-shadow:0 1px 2px rgba(16,24,40,.04),0 10px 28px -20px rgba(16,24,40,.2)}.pp svg.lucide{stroke-width:1.6}
.pp h1,.pp h2,.pp .num{font-weight:600;letter-spacing:-.02em}
@keyframes slam{from{transform:scale(2.2) rotate(-35deg);opacity:0}70%{transform:scale(.9)}}
@keyframes slide{to{transform:translateX(-50%)}}
.slam{animation:slam .45s ease-out backwards}.slide{animation:slide 30s linear infinite}.slide:hover{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.slam,.slide{animation:none}}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`pp wf ${body.className} min-h-screen overflow-x-clip bg-[#FCFCFB]`}>
      <style>{css}</style>
      <Nav />
      {children}
    </div>
  );
}
