import { SectionCard } from "./SectionCard";
import type { EarnStat } from "@/types/bmac";

const STATS: EarnStat[] = [
  {
    title: "Not just a membership",
    body: "Creators who previously only used Patreon noticed a massive increase in earnings after accepting one-off payments.",
  },
  {
    title: "6 new languages",
    body: "We now support Spanish, French, Italian, German and Ukrainian\u2014making it easier for your global audience to support you.",
  },
  {
    title: "Email marketing",
    body: "Instead of paying separately for email marketing tools like Mailchimp, send unlimited emails to your fans for free.",
  },
  {
    title: "Being friendly converts",
    body: "ICYMI, we make it simple and fun for your supporters. While you cannot put a number on feelings, it tends to show on the results.",
  },
  {
    title: "Your privacy comes first",
    body: "Receive fan support safely without disclosing your identity or address. We\u2019ll do the heavy-lifting.",
  },
];

export function EarnMoreSection() {
  return (
    <SectionCard
      heading={
        <>
          Make 20% or more,
          <br />
          <span className="text-[color:var(--grey-v1)]">
            compared to other platforms.
          </span>
        </>
      }
      headingMaxWidth="max-w-[1000px]"
    >
      <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 text-left sm:grid-cols-2 md:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.title}>
            <h3 className="text-[20px] font-bold leading-[26px] text-[color:var(--dark)]">
              {s.title}
            </h3>
            <p className="mt-3 text-[16px] leading-[24px] text-[color:var(--grey-v1)]">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
