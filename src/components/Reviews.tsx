import Image from "next/image";
import { ReviewsData } from "../index";
import Line from "./Line";
import { RiDoubleQuotesL } from "react-icons/ri";

interface Props {
  id: number;
  image: string;
  review: string;
  name:string;
}

export default function ReviewsCard() {
  return (
    
    

    <section className="relative bg-black z-10 container mx-auto max-w-7xl px-4 sm:px-16 md:px-24 py-20 space-y-8">
    <div className="py-8">
        <div className="flex gap-4">
        <Line/>
        <h3 className="uppercase text-emerald-400 font-semibold text-lg">Reviews</h3>
        <Line/>
    </div>

    <div className="w-full md:w-[700px] text-white">
        <p className="text-xl md:text-4xl font-extrabold py-2">Check out what our guests are saying about Eat & Drinks...</p>
    </div>
    </div>

      <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-10">
        {ReviewsData.map((item: Props) => (
          <div key={item.id} className="relative w-full max-w-[540px] [--review-image-h:clamp(15.5rem,62vw,18.5rem)] [--review-image-w:clamp(10rem,44vw,12.75rem)] md:w-[500px] md:max-w-none md:[--review-image-h:19.5rem] md:[--review-image-w:13.75rem]">
            {/* Overlapping Image */}
            <div className="absolute -top-10 left-0 z-10 h-[var(--review-image-h)] w-[var(--review-image-w)] overflow-hidden p-1.5 md:-left-15 md:-top-15 md:p-8">
              <Image
                src={item.image}
                alt={`Review by ${item.id}`}
                fill
                sizes="(max-width: 768px) 45vw, 220px"
                className="object-cover shadow-md shadow-black"
              />
            </div>

            {/* Review Card */}
            <div className="relative right-0 z-0 bg-white px-3 py-2 md:right-0 md:px-24 md:py-0">
                <div className="relative z-20 ml-[calc(var(--review-image-w)+0.75rem)] min-h-[calc(var(--review-image-h)-1.75rem)] w-[calc(100%-var(--review-image-w)-0.75rem)] py-5 pr-1 md:ml-14 md:min-h-0 md:w-100 md:max-w-none md:px-18 md:py-4">
                <RiDoubleQuotesL size={30} className="text-start justify-start md:justify-end text-xl font-extrabold text-black"/>
                <p className="mt-3 text-start text-sm leading-snug text-gray-700 md:mt-0 md:text-base md:leading-relaxed">{item.review}</p>
                <p className="mb-8 mt-2 text-start text-lg font-bold text-gray-800 md:mt-8 md:text-xl">{item.name}</p>
                </div>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
