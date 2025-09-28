import Image from "next/image";
import Line from "./Line";
import FOOD from "../../public/img/cuisine.jpg"
import Link from "next/link";

export default function ImgTxt() {
    return (
        <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 z-10">
            <div className="container mx-auto max-w-7xl  grid grid-cols-1 md:grid-cols-2 gap-12 p-14">
                <div className="w-full h-64 overflow-hidden relative">
                <Image src={FOOD} alt="food image" width={800} height={800} className="shadow-md shadow-black object-contain"/>
                 </div>

                <div>
                    <div className="flex gap-6">
                    <Line/>
                    <h3 className="uppercase text-emerald-600">New Menu</h3>
                    <Line/>
                    </div>

                    <div className="space-y-6 mb-8">
                    <h2 className="text-2xl font-semibold text-white">Lorem ipsum dolor sit amet.</h2>
                    <p className="text-sm font-light text-gray-200">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat officia dolore, quibusdam id dolor dignissimos!</p>
                    </div>

                    <Link href={"/menu"} className="bg-emerald-600 text-white hover:bg-white hover:text-black font-normal uppercase text-sm px-8 py-2 tracking-wider rounded-3xl cursor-pointer">
                        View menu
                    </Link>
                </div>
            </div>
        </section>

        
    )
}