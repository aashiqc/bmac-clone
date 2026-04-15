import { SectionCard } from "./SectionCard";
import type { FeatureStatement } from "@/types/bmac";

const STATEMENTS: FeatureStatement[] = [
  {
    lead: "We don\u2019t call them ",
    body: "\u201ccustomers\u201d or transactions. They are your supporters.",
  },
  {
    lead: "You have ",
    body: "100% ownership of your supporters. We never email them, and you can export the list any time you like.",
  },
  {
    lead: "You get to ",
    body: "talk to a human for help, or if you just like some advice to hit the ground running.",
  },
  {
    lead: "You get paid instantly to your bank account. ",
    body: "No more 30-day delays.",
  },
];

export function DesignedForCreatorsSection() {
  return (
    <SectionCard
      heading={
        <>
          Designed for creators,{" "}
          <span className="text-[color:var(--grey-v1)]">
            not for businesses.
          </span>
        </>
      }
      headingMaxWidth="max-w-[980px]"
    >
      <div className="mt-14 grid grid-cols-1 gap-10 text-left sm:grid-cols-2">
        {STATEMENTS.map((s) => (
          <p
            key={s.body}
            className="text-[20px] leading-[30px] text-[color:var(--grey-v1)]"
          >
            <span className="text-[color:var(--dark)]">{s.lead}</span>
            <span className="text-[color:var(--dark)] font-bold">{s.body}</span>
          </p>
        ))}
      </div>
    </SectionCard>
  );
}
