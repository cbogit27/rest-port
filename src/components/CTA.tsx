import Image from "next/image";
import IMG from "../../public/img/contact.jpg"
import Line from "./Line";

export default function CTA(){
    return (
        <section className="bg-gradient-to-br from-gray-900 via-black to-gray-800 z-10 relative">
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-24 z-0 bottom-0 top-0">
                <div className="relative overflow-hidden h-96 w-full">
                    <Image src={IMG}  alt="image" className="object-fit"/>
                </div>
                <div className="space-y-4">
                        <div className="flex px-8 pt-0 md:pt-8 gap-8">
                            <Line/>
                            <h3 className="uppercase text-emerald-500 text-sm font-normal">Subscrbe to our newsletter</h3>
                            <Line/>
                        </div>
                    <h3 className="text-xl md:text-3xl font-bold text-white px-8 py-2">Lorem, ipsum dolor sit amet consectetur adipisicing elit.</h3>
                    <div className="flex flex-col md:flex-row gap-4 py-4 px-8">
                        <div className="">
                            <input name="email" placeholder="Enter email" className="w-full md:w-64 outline-none text-gray-300 text-normal font-normal border border-gray-700 px-6 py-2"/>
                        </div>
                        <div className="p-1">
                            <button className="uppercase text-sm font-normal rounded-3xl text-white bg-emerald-500 hover:bg-white hover:text-black py-2 px-6 tracking-wider cursor-pointer w-full md:w-content">Subscribe</button>
                        </div>
                    </div>
                    <h6 className="text-md :md:text-lg font-normal py-0 mb-8 px-8 text-gray-400">Lorem ipsum dolor sit amet.</h6>
                </div>
            </div>
            </div>
        </section>
    )
}