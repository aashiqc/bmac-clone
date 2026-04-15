import { SectionCard } from "./SectionCard";

export function PostsSection() {
  return (
    <SectionCard
      label="POSTS, AUDIO & EMAIL"
      heading="Publish your best work"
      subheading="Buy Me a Coffee makes it easy to publish free and exclusive content. Try different formats such as audio, and make it members-only to drive more memberships."
      headingMaxWidth="max-w-[820px]"
    >
      <div className="mt-12 flex flex-col items-center gap-6 md:flex-row md:justify-center">
        <div className="w-full max-w-[640px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bmac/posts_v8.png"
            alt="Posts preview"
            className="w-full rounded-[24px] object-contain shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
          />
        </div>
        <div className="w-full max-w-[260px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bmac/posts_mobile_v8.png"
            alt="Posts mobile preview"
            className="w-full object-contain"
          />
        </div>
      </div>
    </SectionCard>
  );
}
