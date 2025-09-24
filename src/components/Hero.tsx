import Line from "./Line";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

export default function Hero(){
    return (
        <section className="sticky top-0 z-0">
            <div className="relative h-screen w-[530px] md:w-full bg-[url('/img/bg-image.jpg')] bg-cover bg-no-repeat">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="p-8 absolute inset-0 items-center justify-start flex max-w-7xl mx-auto container">
                <div className="space-y-2 mb-24">
                    <div className="flex gap-4 my-8">
                        <Line/>
                        <h5 className="text-emerald-400 uppercase text-sm font-medium">gallery | bar | lounge</h5>
                        <Line/>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-white font-extrabold text-4xl">Lorem ipsum dolor sit amet adipisicing elit.</h3>
                        <p className="text-white font-md text-normal">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil minus tempore delectus.</p>
                        <div className="py-8">     
                        <button className="border border-gray-200 rounded-3xl bg-transparent text-emerald-400 hover:bg-emerald-400 hover:text-white text-sm font-normal px-6 py-2 mt-4 uppercase tracking-wider cursor-pointer">check out upcoming events</button>
                        </div>
                    </div>

                     <div className="flex justify-between pt-36">
                            <h3 className="text-sm font-normal text-white tracking-tightest md:tracking-wide">We are social, EXPLORE...</h3>
                            <ul className="flex gap-4 md:gap-8">
                                <li className="cursor-pointer text-gray-400 hover:text-white"><FaYoutube /></li>
                                <li className="cursor-pointer text-gray-400 hover:text-white"><FaInstagram /></li>
                                <li className="cursor-pointer text-gray-400 hover:text-white"><FaTiktok /></li>
                                <li className="cursor-pointer text-gray-400 hover:text-white"><FaTwitter /></li>
                                <li className="cursor-pointer text-gray-400 hover:text-white"><FaFacebookF /></li>
                            
                            </ul>
                        </div>
                </div>

                
                
            </div>
            </div>
        </section>
    )
}