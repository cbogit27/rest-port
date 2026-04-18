"use client";

import ICON from "../../public/img/icon.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { ScrollData } from "../index";
import { useRef, useEffect } from "react";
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

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  };

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative z-10 bg-black px-4 py-12 sm:px-8 sm:py-14">
      {/* Chevron Buttons */}
      <button
        onClick={scrollLeft}
        aria-label="Scroll Left"
        className="absolute top-1/2 left-4 z-10 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full cursor-pointer"
      >
        <ChevronLeft size={40} color="white" />
      </button>

      <button
        onClick={scrollRight}
        aria-label="Scroll Right"
        className="absolute top-1/2 right-4 z-10 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full cursor-pointer"
      >
        <ChevronRight size={40} color="white" />
      </button>

      {/* Scrollable Card Container */}
      <div
        ref={scrollRef}
        className="flex gap-0 overflow-x-auto scroll-smooth touch-pan-x snap-x snap-mandatory p-2 scroll-hide"
      >
        {ScrollData.map((item: Props) => (
          <Link
             href={"/events"}
            key={item.id}
            className="min-w-[calc(100vw-4rem)] snap-start sm:min-w-[440px] md:min-w-[485px]"
          >
            <div className="relative h-[480px] w-full cursor-pointer overflow-hidden shadow-lg transition-transform duration-500 hover:scale-[1.02] sm:h-[540px] md:h-[600px]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 640px) calc(100vw - 4rem), (max-width: 768px) 440px, 485px"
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
