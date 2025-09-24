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
    
    

    <section className="relative bg-black z-10 container mx-auto max-w-7xl px-16 md:px-24 py-20 space-y-8">
    <div className="py-8">
        <div className="flex gap-4">
        <Line/>
        <h3 className="uppercase text-emerald-400 font-semibold text-lg">Reviews</h3>
        <Line/>
    </div>

    <div className="w-[400px] md:w-[700px] text-white">
        <p className="text-xl md:text-4xl font-extrabold py-2">Check out what our guests are saying about Eat & Drinks...</p>
    </div>
    </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10">
        {ReviewsData.map((item: Props) => (
          <div key={item.id} className="relative w-[400px] md:w-[500px]">
            {/* Overlapping Image */}
            <div className="absolute -top-10 md:-top-15 left-20 md:-left-15 z-10 w-full h-78 overflow-hidden p-2 md:p-8">
              <Image
                src={item.image}
                alt={`Review by ${item.id}`}
                width={220}
                height={100}
                className="object-cover shadow-md shadow-black"
              />
            </div>

            {/* Review Card */}
            <div className="bg-white py-2 md:py-0 px-8 md:px-24 relative right-2 md:right-0 z-0">
                <div className="w-100 py-2 md:py-4 px-6 md:px-18 top-20 right-0 md:right-10">
                <RiDoubleQuotesL size={30} className="mt-30 md:mt-0 md:ml-14 text-start  justify-start md:justify-end text-xl font-extrabold text-black"/>
                <p className="mt-30 md:mt-0 md:ml-14 text-gray-700 text-base leading-relaxed text-start justify-start md:justify-end">{item.review}</p>
                <p className="text-xl font-bold text-gray-800 mb-8 md:ml-14 text-start  justify-start md:justify-end mt-2 md:mt-8">{item.name}</p>
                </div>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
