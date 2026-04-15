import type { SVGProps } from "react";

export function CoffeeCupIcon({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M4 10h22l-1.5 22a5 5 0 0 1-5 4.6h-9a5 5 0 0 1-5-4.6L4 10z"
        fill="#ffdd00"
        stroke="#191924"
        strokeWidth="1.6"
      />
      <path
        d="M10 4c0 2.2 1.3 2.8 1.3 5s-1.3 2.8-1.3 5M16 4c0 2.2 1.3 2.8 1.3 5s-1.3 2.8-1.3 5M22 4c0 2.2 1.3 2.8 1.3 5s-1.3 2.8-1.3 5"
        stroke="#191924"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function HeartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M12 21s-7-4.35-9.5-8.5C.7 9.4 2.7 5 7 5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 4.3 0 6.3 4.4 4.5 7.5C19 16.65 12 21 12 21z" />
    </svg>
  );
}

export function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l2.9 6.9 7.4.6-5.6 4.9 1.7 7.3L12 17.8 5.6 21.7l1.7-7.3L1.7 9.5l7.4-.6L12 2z" />
    </svg>
  );
}

export function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export function BmacWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="inline-flex items-baseline gap-2">
        <CoffeeCupIcon className="h-6 w-5 -translate-y-[2px]" />
        <span className="font-bold tracking-tight text-[color:var(--dark)]">
          Buy me a coffee
          <sup className="ml-0.5 text-[10px] font-normal">®</sup>
        </span>
      </span>
    </span>
  );
}
