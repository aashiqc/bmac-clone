import { SectionCard } from "./SectionCard";
import { HeartIcon } from "./icons";

const SUPPORTERS = [
  { image: "/images/bmac/creator_thumbnail_3.png", name: "Cathy G", amount: "bought a coffee.", note: "Thanks Cathy! \u2764\ufe0f" },
  { image: "/images/bmac/creator_thumbnail_1.png", name: "Tony Steel", amount: "bought 3 coffees.", note: "Have a coffee or three, cream AND sugar :)" },
  { image: "/images/bmac/creator_thumbnail_5.png", name: "Anie", amount: "bought 10 coffees.", note: "Keep creating!" },
  { image: "/images/bmac/creator_thumbnail_2.png", name: "Alex", amount: "bought 25 coffees.", note: "Thanks Alex!" },
];

export function SupportSection() {
  return (
    <SectionCard
      label="SUPPORT"
      heading="Give your audience an easy way to say thanks."
      subheading="Buy Me a Coffee makes supporting fun and easy. In just a couple of taps, your fans can make the payment (buy you a coffee) and leave a message."
      headingMaxWidth="max-w-[900px]"
    >
      <div className="mt-12 flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-center">
        {/* Left: tip panel */}
        <div className="w-full max-w-[420px] rounded-[24px] border border-black/5 bg-[color:var(--floral-white)] p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/bmac/creator_thumbnail_4.png"
              alt="Juliet"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="text-[14px] font-bold text-[color:var(--dark)]">Juliet</p>
              <p className="text-[12px] text-[color:var(--grey-v1)]">@juliet</p>
            </div>
          </div>
          <p className="mt-4 text-[20px] font-bold text-[color:var(--dark)]">
            Buy Juliet a coffee <span aria-hidden>{"\u2615"}</span>
          </p>
          <div className="mt-4 flex items-center gap-2">
            {[1, 3, 5].map((n) => (
              <button
                key={n}
                type="button"
                className="h-12 w-12 rounded-full bg-white text-[16px] font-bold text-[color:var(--dark)] shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className="h-12 flex-1 rounded-full bg-white text-[14px] font-bold text-[color:var(--grey-v1)] shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
            >
              Custom
            </button>
          </div>
          <textarea
            placeholder="Say something nice..."
            rows={3}
            className="mt-4 w-full rounded-[16px] bg-white p-4 text-[14px] text-[color:var(--dark)] placeholder:text-[color:var(--grey-v1)] focus:outline-none"
          />
          <button
            type="button"
            className="mt-4 w-full rounded-full bg-yellow-bmac py-3 text-[15px] font-bold text-[color:var(--dark)]"
          >
            Support
          </button>
        </div>

        {/* Right: recent supporters feed */}
        <div className="w-full max-w-[420px] rounded-[24px] border border-black/5 bg-[color:var(--floral-white)] p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.04)]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-[color:var(--grey-v1)]">
            Recent Supporters
          </p>
          <ul className="mt-4 space-y-4">
            {SUPPORTERS.map((s) => (
              <li key={s.name} className="flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.image}
                  alt={s.name}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <div className="flex-1 text-[13px] leading-[18px] text-[color:var(--dark)]">
                  <p>
                    <strong className="font-bold">{s.name}</strong> {s.amount}
                  </p>
                  <p className="mt-0.5 text-[color:var(--grey-v1)]">{s.note}</p>
                </div>
                <HeartIcon className="h-4 w-4 shrink-0 text-[color:var(--accent-red)]" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
}
