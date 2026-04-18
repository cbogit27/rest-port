import Image from "next/image";
import IMG from "../../public/img/contact.jpg"
import Line from "./Line";

export default function CTA(){
    return (
        <section className="bg-gradient-to-br from-gray-900 via-black to-gray-800 z-10 relative">
            <div className="container mx-auto max-w-7xl">
                <div className="z-0 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-24">
                <div className="relative h-80 w-full overflow-hidden md:h-96">
                    <Image src={IMG} alt="image" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/>
                </div>
                <div className="space-y-4">
                        <div className="flex px-8 pt-0 md:pt-8 gap-8">
                            <Line/>
                            <h3 className="uppercase text-emerald-500 text-sm font-normal">Subscribe to our newsletter</h3>
                            <Line/>
                        </div>
                    <h3 className="text-xl md:text-3xl font-bold text-white px-8 py-2">Lorem, ipsum dolor sit amet consectetur adipisicing elit.</h3>
                    <div className="flex flex-col md:flex-row gap-4 py-4 px-8">
                        <div className="">
                            <input name="email" placeholder="Enter email" className="w-full md:w-64 outline-none text-gray-300 text-normal font-normal border border-gray-700 px-6 py-2"/>
                        </div>
                        <div className="p-1 md:p-0">
                            <button className="w-full cursor-pointer rounded-3xl bg-emerald-500 px-6 py-2 text-sm font-normal uppercase tracking-wider text-white hover:bg-white hover:text-black md:w-auto">Subscribe</button>
                        </div>
                    </div>
                    <h6 className="text-md mb-8 px-8 py-0 font-normal text-gray-400 md:text-lg">Lorem ipsum dolor sit amet.</h6>
                </div>
            </div>
            </div>
        </section>
    )
}
