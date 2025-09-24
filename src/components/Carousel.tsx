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

      <div className="flex grid grid-cols-1 lg:grid-cols-3 gap-0">
        {CardsData.map((item:Props) => (
          <div key={item.id}>
            <div className="relative h-100 w-full overflow-hidden cursor-pointer">
              <div className="absolute inset-0 h-screen">
              <Image src={item.image} alt={item.name} width={800} height={1200} />
              </div>
              <div className="absolute inset-0 bg-black/50 hover:bg-black/60"></div>
              <Link href={item.url}>
              <h3 className="absolute inset-0 top-80 left-0 p-4 text-emerald-500 hover:text-emerald-300 cursor-pointer text-xl font-semibold uppercase">{item.name}</h3>
              </Link>
        
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
