import {CardsData} from "../index";
import Image from "next/image";
import Link from "next/link";

interface Props  {
  id: number;
  name: string;
  image: string;
  url:string
};

export default function Carousel() {
  return (
    <section className="relative">

      <div className="grid grid-cols-1 gap-0 lg:grid-cols-3">
        {CardsData.map((item:Props) => (
          <div key={item.id}>
            <div className="relative h-[320px] w-full cursor-pointer overflow-hidden sm:h-[400px]">
              <Image src={item.image} alt={item.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              <div className="absolute inset-0 bg-black/50 hover:bg-black/60"></div>
              <Link href={item.url}>
              <h3 className="absolute bottom-6 left-0 cursor-pointer p-4 text-xl font-semibold uppercase text-emerald-500 hover:text-emerald-300 sm:bottom-10">{item.name}</h3>
              </Link>
        
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
