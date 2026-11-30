"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";

interface ShowcaseAsset {
  id: string;
  category: "ONSHORE" | "GAS PLANT" | "OFFSHORE";
  title: string;
  omlCode: string;
  location: string;
  image: string;
}

const SHOWCASE_ASSETS: ShowcaseAsset[] = [
  {
    id: "oml-34",
    category: "GAS PLANT",
    title: "UTOROGU & UGHELLI CLUSTER",
    omlCode: "OML 34",
    location: "DELTA STATE // 48,200 BPD",
    image: "/images/asset-gasplant.jpg",
  },
  {
    id: "oml-40",
    category: "OFFSHORE",
    title: "OPUAMA & BENIN RIVER",
    omlCode: "OML 40",
    location: "DELTA SWAMP // 31,850 BPD",
    image: "/images/asset-offshore.jpg",
  },
  {
    id: "oml-30",
    category: "ONSHORE",
    title: "UZERE & OLOMORO CORRIDOR",
    omlCode: "OML 30",
    location: "DELTA STATE // 54,600 BPD",
    image: "/images/asset-onshore.jpg",
  },
  {
    id: "oml-17",
    category: "ONSHORE",
    title: "PORT HARCOURT NORTH",
    omlCode: "OML 17",
    location: "RIVERS STATE // 46,900 BPD",
    image: "/images/asset-gasplant.jpg",
  },
];

export function AssetCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollByCard = (direction: "prev" | "next") => {
    const nextIndex =
      direction === "next"
        ? Math.min(SHOWCASE_ASSETS.length - 1, activeSlide + 1)
        : Math.max(0, activeSlide - 1);
    setActiveSlide(nextIndex);

    if (trackRef.current) {
      const cardWidth = trackRef.current.clientWidth >= 768 ? 420 : 300;
      trackRef.current.scrollBy({
        left: direction === "next" ? cardWidth : -cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="infrastructure"
      aria-label="Strategic asset showcase"
      className="bg-concrete py-14 text-carbon sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Header Bar */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D1D1CE] pb-6">
          <h2 className="max-w-[20ch] font-display text-[32px] leading-[1.04] font-medium tracking-[-0.02em] text-carbon uppercase sm:text-[40px]">
            INFRASTRUCTURE BUILT TO PERFORM FOR DECADES.
          </h2>
          <Link
            href="/dashboard"
            className="chamfer-btn inline-flex h-10 items-center gap-2 bg-vermilion px-4 font-mono text-[11px] font-medium tracking-[0.04em] text-carbon uppercase transition-opacity duration-150 hover:opacity-90"
          >
            <span>VIEW ALL LEASES</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        {/* Horizontal Interactive Asset Track */}
        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SHOWCASE_ASSETS.map((item) => (
            <article
              key={item.id}
              className="group relative flex w-[300px] shrink-0 snap-start flex-col sm:w-[400px]"
            >
              <div className="chamfer-card relative aspect-[4/3] w-full overflow-hidden bg-carbon">
                <Image
                  src={item.image}
                  alt={`${item.omlCode} ${item.title}`}
                  fill
                  sizes="(max-width: 640px) 300px, 400px"
                  className="object-cover grayscale contrast-115 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
                {/* Category Tag */}
                <span className="absolute top-3 left-3 bg-concrete px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] text-carbon uppercase">
                  {item.category}
                </span>

                {/* Bottom-right Vermilion + Inspect Trigger */}
                <Link
                  href={`/dashboard?asset=${item.id}`}
                  aria-label={`Inspect ${item.omlCode} in command center`}
                  className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center bg-vermilion text-carbon transition-opacity duration-150 hover:opacity-90"
                >
                  <Plus size={16} strokeWidth={1.5} />
                </Link>
              </div>

              <div className="mt-3 flex items-start justify-between gap-3 border-t border-[#D1D1CE] pt-3">
                <div>
                  <h3 className="font-display text-[17px] leading-5 font-medium tracking-[-0.01em] text-carbon uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-carbon/65 tabular-nums">
                    {item.location}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium text-carbon tabular-nums">
                  {item.omlCode}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Square Arrow Controls */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous asset"
              className="flex h-9 w-9 items-center justify-center bg-carbon text-concrete transition-opacity duration-150 hover:opacity-85 active:scale-[0.98]"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next asset"
              className="flex h-9 w-9 items-center justify-center bg-carbon text-concrete transition-opacity duration-150 hover:opacity-85 active:scale-[0.98]"
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
          <span className="font-mono text-[11px] text-carbon/65 tabular-nums">
            0{activeSlide + 1} / 0{SHOWCASE_ASSETS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
