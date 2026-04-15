import { SectionCard } from "./SectionCard";
import { CheckIcon } from "./icons";
import type { MembershipTier } from "@/types/bmac";

const TIERS: MembershipTier[] = [
  {
    name: "Basic membership",
    price: "$5/month",
    banner: "/images/bmac/membership_banner_1.png",
    benefits: [
      "33% OFF all my eBooks & services",
      "Access to members-only Discord",
      "Exclusive posts and messages",
    ],
  },
  {
    name: "Pro membership",
    price: "$15/month",
    banner: "/images/bmac/membership_banner_2.png",
    benefits: [
      "Support me on a monthly basis",
      "Email alert for new posts",
      "Exclusive posts and messages",
    ],
  },
  {
    name: "Advanced membership",
    price: "$25/month",
    banner: "/images/bmac/membership_banner_3.png",
    benefits: [
      "Monthly printable journal pages",
      "Email alert for new posts",
      "Work in progress updates",
    ],
  },
];

export function MembershipsSection() {
  return (
    <SectionCard
      label="MEMBERSHIPS"
      heading="Start a membership for your biggest fans."
      subheading="Earn a recurring income by accepting monthly or yearly subscriptions. Share exclusive content, or just give them a way to support your work on an ongoing basis."
      headingMaxWidth="max-w-[900px]"
    >
      <div className="mt-12 grid grid-cols-1 gap-5 text-left md:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className="overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tier.banner} alt="" className="h-28 w-full object-cover" />
            <div className="p-5">
              <p className="text-[15px] font-bold text-[color:var(--dark)]">{tier.name}</p>
              <p className="mt-1 text-[22px] font-bold text-[color:var(--dark)]">{tier.price}</p>
              <ul className="mt-4 space-y-2">
                {tier.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px] text-[color:var(--dark)]">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--dark)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-center gap-10 text-left">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bmac/creator_group_1.png"
            alt="Members"
            className="h-12 w-20 object-contain"
          />
          <div>
            <p className="text-[22px] font-bold text-[color:var(--dark)]">286</p>
            <p className="text-[12px] text-[color:var(--grey-v1)]">Members</p>
          </div>
        </div>
        <div>
          <p className="text-[22px] font-bold text-[color:var(--dark)]">$1,500</p>
          <p className="text-[12px] text-[color:var(--grey-v1)]">Earned this month</p>
        </div>
      </div>
    </SectionCard>
  );
}
