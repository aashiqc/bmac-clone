import { StarIcon } from "./icons";

type Tile = {
  image: string;
  href: string;
  side: "left" | "right";
  top: number;
  rotate: number;
  sideOffset: string;
};

const TILES: Tile[] = [
  { image: "/images/bmac/creator_tile_1.png", href: "#", side: "left", top: 130, rotate: -4, sideOffset: "2vw" },
  { image: "/images/bmac/creator_tile_2.png", href: "#", side: "left", top: 360, rotate: 3, sideOffset: "4vw" },
  { image: "/images/bmac/creator_tile_3.png", href: "#", side: "left", top: 600, rotate: -2, sideOffset: "1.5vw" },
  { image: "/images/bmac/creator_tile_4.png", href: "#", side: "right", top: 160, rotate: 4, sideOffset: "3vw" },
  { image: "/images/bmac/creator_tile_5.png", href: "#", side: "right", top: 380, rotate: -3, sideOffset: "2vw" },
  { image: "/images/bmac/creator_tile_6_v1.png", href: "#", side: "right", top: 620, rotate: 3, sideOffset: "4vw" },
];

function CreatorTile({ tile }: { tile: Tile }) {
  const sideStyle =
    tile.side === "left" ? { left: tile.sideOffset } : { right: tile.sideOffset };
  return (
    <a
      href={tile.href}
      className="creator-card-anim absolute hidden w-[190px] transition-transform duration-200 hover:-translate-y-1 lg:block"
      style={{
        top: tile.top,
        ...sideStyle,
        ["--rot" as string]: `${tile.rotate}deg`,
      }}
      aria-label="Creator page"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={tile.image}
        alt=""
        className="h-auto w-full select-none"
        draggable={false}
        loading="lazy"
      />
    </a>
  );
}

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden px-6 pt-[172px] sm:pt-[110px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="pointer-events-auto relative h-full w-full">
          {TILES.map((t) => (
            <CreatorTile key={t.image} tile={t} />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[730px] flex-col items-center text-center">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex gap-0.5 text-[#2a8c5b]">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-4 w-4" />
            ))}
          </div>
          <span className="text-[15px] text-[color:var(--dark)]">
            Loved by 2,000,000+ creators
          </span>
        </div>

        <h1 className="text-[96px] font-bold leading-[95px] -tracking-[0.025em] text-[color:var(--dark)] md:text-[72px] md:leading-[76px] sm:text-[52px] sm:leading-[56px]">
          Fund your creative work
        </h1>

        <p className="mt-6 max-w-[600px] text-[20px] leading-[28px] text-[color:var(--dark)] sm:text-[18px]">
          Accept support. Start a membership. Setup a shop. It&rsquo;s easier than you think.
        </p>

        <a
          href="#"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-yellow-bmac px-10 py-5 text-[22px] font-bold text-[color:var(--dark)] shadow-sm transition hover:brightness-95"
        >
          Start my page
        </a>

        <p className="mt-4 text-[15px] text-[color:var(--dark)]">
          It&rsquo;s free and takes less than a minute!
        </p>
      </div>
    </section>
  );
}
