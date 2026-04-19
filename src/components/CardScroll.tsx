"use client";

import ICON from "../../public/img/icon.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { ScrollData } from "../index";
import { useRef, useEffect, useCallback } from "react";
import Link from "next/link";

interface Props {
  id: number;
  name: string;
  image: string;
  event: string;
  date:string
}

export default function CardScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const getCards = useCallback(() => {
    return Array.from(
      scrollRef.current?.querySelectorAll<HTMLElement>("[data-scroll-card]") ?? []
    );
  }, []);

  const getCurrentIndex = useCallback(() => {
    const container = scrollRef.current;
    const cards = getCards();

    if (!container || cards.length === 0) {
      return 0;
    }

    return cards.reduce((closestIndex, card, index) => {
      const closestCard = cards[closestIndex];
      const cardLeft = card.offsetLeft - container.offsetLeft;
      const closestLeft = closestCard.offsetLeft - container.offsetLeft;
      const viewportCenter = container.scrollLeft + container.clientWidth / 2;
      const cardCenter = cardLeft + card.offsetWidth / 2;
      const closestCenter = closestLeft + closestCard.offsetWidth / 2;

      return Math.abs(cardCenter - viewportCenter) <
        Math.abs(closestCenter - viewportCenter)
        ? index
        : closestIndex;
    }, 0);
  }, [getCards]);

  const scrollToCard = useCallback((index: number) => {
    const container = scrollRef.current;
    const cards = getCards();

    if (!container || cards.length === 0) {
      return;
    }

    const safeIndex = (index + cards.length) % cards.length;
    const card = cards[safeIndex];
    const cardLeft = card.offsetLeft - container.offsetLeft;
    const target = cardLeft - (container.clientWidth - card.offsetWidth) / 2;

    container.scrollTo({ left: target, behavior: "smooth" });
  }, [getCards]);

  const scrollLeft = () => {
    scrollToCard(getCurrentIndex() - 1);
  };

  const scrollRight = () => {
    scrollToCard(getCurrentIndex() + 1);
  };

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      scrollToCard(getCurrentIndex() + 1);
    }, 10000);
    return () => clearInterval(interval);
  }, [getCurrentIndex, scrollToCard]);

  return (
    <section className="relative z-10 bg-black px-3 py-12 [--scroll-card-gap:1rem] [--scroll-card-width:calc(100vw-7.5rem)] min-[480px]:[--scroll-card-width:22rem] sm:px-8 sm:py-14 sm:[--scroll-card-gap:1.25rem] sm:[--scroll-card-width:440px] md:[--scroll-card-gap:1.5rem] md:[--scroll-card-width:min(58vw,640px)]">
      {/* Chevron Buttons */}
      <button
        onClick={scrollLeft}
        aria-label="Scroll Left"
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/20 p-2 hover:bg-white/40 sm:left-4"
      >
        <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" color="white" />
      </button>

      <button
        onClick={scrollRight}
        aria-label="Scroll Right"
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/20 p-2 hover:bg-white/40 sm:right-4"
      >
        <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" color="white" />
      </button>

      {/* Scrollable Card Container */}
      <div
        ref={scrollRef}
        className="scroll-hide flex gap-[var(--scroll-card-gap)] overflow-x-auto scroll-smooth touch-pan-x snap-x snap-mandatory px-[calc((100%-var(--scroll-card-width))/2)] py-2"
      >
        {ScrollData.map((item: Props) => (
          <Link
             href={"/events"}
            key={item.id}
            data-scroll-card
            className="w-[var(--scroll-card-width)] flex-none snap-center"
          >
            <div className="relative h-[480px] w-full cursor-pointer overflow-hidden shadow-lg transition-transform duration-500 hover:scale-[1.02] sm:h-[540px] md:h-[600px]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 640px) calc(100vw - 7.5rem), (max-width: 768px) 440px, min(58vw, 640px)"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

              <div className="absolute bottom-4 left-4 right-4 z-0">
                <div className="mb-16 flex flex-col items-start justify-center gap-5 sm:mb-24 sm:gap-8">
                  <button className="mb-8 cursor-pointer px-4 py-3 text-2xl font-extrabold uppercase text-zinc-100 sm:mb-18 sm:px-8 sm:py-4 sm:text-3xl">
                    {item.name}
                  </button>
                  <h3 className="px-4 text-xl font-bold italic text-white sm:px-8 sm:text-2xl">
                    {item.event}
                  </h3>
                  <h6 className="px-4 text-end text-base font-bold uppercase italic text-slate-300 sm:px-8 sm:text-lg">{item.date}</h6>
                </div>

                <div className="relative h-20 w-full px-4 sm:px-8">
                  <Image
                    src={ICON}
                    alt="logo image"
                    width={150}
                    height={50}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
