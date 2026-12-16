import Reveal from "@/components/ui/Reveal";
import { toneOf } from "@/lib/tone";

export default function SectionShell({
  id,
  index,
  eyebrow,
  title,
  italicWord,
  tone = "mustard",
  variant = "dark",
  children,
}) {
  const t = toneOf(tone);
  const isPaper = variant === "paper";

  return (
    <section
      id={id}
      className={`relative w-full scroll-mt-24 px-4 py-24 sm:px-8 ${
        isPaper ? "bg-paper text-[#0A0A0A]" : "bg-transparent text-editorial"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <p
            className={`eyebrow mb-4 flex items-center gap-3 ${
              isPaper ? "text-[#9E1C1C]" : t.text
            }`}
          >
            <span className="tabular font-semibold">[{index}]</span>
            <span aria-hidden="true" className="h-[1px] w-8 bg-current opacity-60" />
            <span>{eyebrow}</span>
          </p>
        </Reveal>

        {title ? (
          <Reveal delay={0.04} className="max-w-4xl">
            <h2
              className={`font-display text-3xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl ${
                isPaper ? "text-[#0A0A0A]" : "text-editorial"
              }`}
            >
              {title}{" "}
              {italicWord ? (
                <span
                  className={`font-serif font-normal italic ${
                    isPaper ? "text-crimson" : "text-mustard"
                  }`}
                >
                  {italicWord}
                </span>
              ) : null}
            </h2>
          </Reveal>
        ) : null}

        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
