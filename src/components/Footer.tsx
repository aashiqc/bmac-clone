import type { FooterColumn } from "@/types/bmac";

const COLUMNS: FooterColumn[] = [
  {
    title: "Buy Me a Coffee",
    links: [
      { label: "About", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Feature requests", href: "#" },
    ],
  },
  {
    title: "Apps",
    links: [
      { label: "iOS", href: "#" },
      { label: "Android", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Buttons", href: "#" },
      { label: "QR Code", href: "#" },
      { label: "Stream Alerts", href: "#" },
    ],
  },
  {
    title: "Compare",
    links: [
      { label: "Ko-fi comparison", href: "#" },
      { label: "Patreon comparison", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1128px] px-6 py-12 lg:px-0">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-[13px] font-bold uppercase tracking-[1.5px] text-[color:var(--grey-v1)]">
              {col.title}
            </p>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[15px] text-[color:var(--dark)] hover:opacity-70"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-6 text-[13px] text-[color:var(--grey-v1)] md:flex-row md:items-center md:justify-between">
        <p>{"\u00a9"} Buy Me a Coffee</p>
        <div className="flex gap-6">
          <a href="#" className="hover:opacity-70">Security policy</a>
          <a href="#" className="hover:opacity-70">Privacy</a>
          <a href="#" className="hover:opacity-70">Terms</a>
        </div>
      </div>
    </footer>
  );
}
