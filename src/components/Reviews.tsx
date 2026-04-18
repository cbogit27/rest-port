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
    
    

    <section className="relative z-10 mx-auto max-w-7xl space-y-8 bg-black px-5 py-16 sm:px-8 md:px-24 md:py-20">
    <div className="py-8">
        <div className="flex gap-4">
        <Line/>
        <h3 className="uppercase text-emerald-400 font-semibold text-lg">Reviews</h3>
        <Line/>
    </div>

    <div className="w-full max-w-[700px] text-white">
        <p className="text-xl md:text-4xl font-extrabold py-2">Check out what our guests are saying about Eat & Drinks...</p>
    </div>
    </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10">
        {ReviewsData.map((item: Props) => (
          <div key={item.id} className="relative w-full md:w-[500px]">
            {/* Overlapping Image */}
            <div className="absolute -top-8 left-4 z-10 h-48 w-48 overflow-hidden p-2 md:-left-15 md:-top-15 md:h-78 md:w-full md:p-8">
              <Image
                src={item.image}
                alt={`Review by ${item.id}`}
                width={220}
                height={100}
                className="object-cover shadow-md shadow-black"
              />
            </div>

            {/* Review Card */}
            <div className="relative z-0 bg-white px-4 py-2 pt-44 md:right-0 md:px-24 md:py-0 md:pt-2">
                <div className="w-full px-2 py-4 md:px-18">
                <RiDoubleQuotesL size={30} className="text-start text-xl font-extrabold text-black md:ml-14"/>
                <p className="text-start text-base leading-relaxed text-gray-700 md:ml-14">{item.review}</p>
                <p className="mb-8 mt-2 text-start text-xl font-bold text-gray-800 md:ml-14 md:mt-8">{item.name}</p>
                </div>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
