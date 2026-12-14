import { toneOf } from "@/lib/tone";

export default function Tag({ children, icon: Icon, tone = "mustard" }) {
  const t = toneOf(tone);
  return (
    <span className="inline-flex items-center gap-2 rounded-none border border-hairline bg-[#111111] px-3 py-1 font-mono text-xs uppercase tracking-wider text-editorial">
      {Icon ? <Icon size={13} strokeWidth={2} className={t.text} /> : null}
      {children}
    </span>
  );
}
