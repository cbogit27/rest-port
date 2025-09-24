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
    <section className="z-10 px-8 py-14 relative bg-black">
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
            className="min-w-[440px] md:min-w-[485px] snap-start"
          >
            <div className="relative h-[600px] w-full overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-500 cursor-pointer">
              <Image
                src={item.image}
                alt={item.name}
                width={800}
                height={800}
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

              <div className="absolute bottom-4 left-4 right-4 z-0">
                <div className="flex flex-col gap-8 items-start justify-center mb-24">
                  <button className="px-8 py-4 text-emerald-500 text-4xl font-extrabold uppercase cursor-pointer mb-18">
                    {item.name}
                  </button>
                  <h3 className="text-white text-2xl font-bold italic px-8">
                    {item.event}
                  </h3>
                  <h6 className="italic text-slate-300 text-lg font-bold text-end justify-end px-8 uppercase">{item.date}</h6>
                </div>

                <div className="relative w-full h-20 px-8">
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
