"use client";

import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";
import type { ReactNode } from "react";

export function SectionCard({
  label,
  heading,
  subheading,
  children,
  className,
  headingMaxWidth,
}: {
  label?: string;
  heading: ReactNode;
  subheading?: ReactNode;
  children?: ReactNode;
  className?: string;
  headingMaxWidth?: string;
}) {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <section
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={cn(
        "bmac-animate mx-auto mb-6 w-full max-w-[1128px] rounded-[48px] bg-white px-24 py-12 text-center md:px-12 md:py-8",
        className,
      )}
    >
      {label && (
        <h2 className="mb-6 text-[16px] font-bold uppercase tracking-[2px] text-[color:var(--grey-v1)]">
          {label}
        </h2>
      )}
      <h3
        className={cn(
          "mx-auto text-[64px] font-bold leading-[80px] tracking-[-0.02em] text-[color:var(--dark)] md:text-[48px] md:leading-[56px] sm:text-[36px] sm:leading-[42px]",
          headingMaxWidth,
        )}
      >
        {heading}
      </h3>
      {subheading && (
        <p className="mx-auto mt-6 max-w-[720px] text-[20px] leading-[32px] text-[color:var(--dark)]">
          {subheading}
        </p>
      )}
      {children}
    </section>
  );
}
