import { SectionCard } from "./SectionCard";
import { StarIcon } from "./icons";

export function ShopSection() {
  return (
    <SectionCard
      label="SHOP"
      heading="Introducing Shop, the creative way to sell."
      subheading={"The things you\u2019d like to sell probably do not belong in a Shopify store. Shop is designed from the ground up with creators in mind. Whether it\u2019s a 1-1 Zoom call, art commissions, or an ebook, Shop is for you."}
      headingMaxWidth="max-w-[900px]"
    >
      <div className="mt-12 flex flex-col items-center gap-8 md:flex-row md:justify-center">
        <div className="relative w-full max-w-[420px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bmac/shops_mobile_v8.png"
            alt="Shop mobile preview"
            className="w-full object-contain"
          />
        </div>

        <div className="flex flex-col gap-4 text-left md:max-w-[340px]">
          <div className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
            <p className="text-[13px] font-bold text-[color:var(--grey-v1)]">Design E-book</p>
            <p className="mt-2 text-[24px] font-bold text-[color:var(--dark)]">$200</p>
            <div className="mt-3 flex items-center gap-1 text-[13px] text-[color:var(--dark)]">
              <StarIcon className="h-4 w-4 text-[#f5a623]" />
              <span className="font-bold">4.9</span>
              <span className="text-[color:var(--grey-v1)]">(36)</span>
            </div>
          </div>

          <div className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
            <p className="text-[13px] font-bold text-[color:var(--grey-v1)]">Sales</p>
            <p className="mt-2 text-[28px] font-bold text-[color:var(--dark)]">753</p>
            <p className="mt-1 text-[12px] text-[color:var(--grey-v1)]">One-tap checkout</p>
          </div>

          <div className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
            <p className="text-[13px] font-bold text-[color:var(--grey-v1)]">Earnings</p>
            <p className="mt-2 text-[28px] font-bold text-[color:var(--dark)]">$244</p>
            <p className="mt-1 text-[12px] text-[color:var(--grey-v1)]">Liked it? Give rating</p>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
