import Line from "./Line";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

export default function Hero(){
    return (
        <section className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url('/img/bg-image.jpg')] bg-cover bg-no-repeat">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 mx-auto flex w-full max-w-7xl items-center justify-start px-5 py-8 sm:px-8">
                <div className="mb-10 w-full max-w-2xl space-y-2 sm:mb-24">
                    <div className="my-6 flex items-center gap-3 sm:my-8 sm:gap-4">
                        <Line/>
                        <h5 className="text-sm font-medium uppercase text-emerald-400">gallery | bar | lounge</h5>
                        <Line/>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-3xl font-extrabold text-white sm:text-4xl">Lorem ipsum dolor sit amet adipisicing elit.</h3>
                        <p className="font-md text-normal max-w-xl text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil minus tempore delectus.</p>
                        <div className="py-6 sm:py-8">     
                        <button className="mt-4 cursor-pointer rounded-3xl border border-gray-200 bg-transparent px-5 py-2 text-sm font-normal uppercase tracking-wider text-emerald-400 hover:bg-emerald-400 hover:text-white sm:px-6">check out upcoming events</button>
                        </div>
                    </div>

                     <div className="flex flex-col gap-4 pt-16 sm:flex-row sm:items-center sm:justify-between sm:pt-28 md:pt-36">
                            <h3 className="text-sm font-normal tracking-tight text-white md:tracking-wide">We are social, EXPLORE...</h3>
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
