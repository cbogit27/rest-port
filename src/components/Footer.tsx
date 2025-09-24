import Image from "next/image";
import LOGO from "../../public/img/logo.png"
import { ImLocation2 } from "react-icons/im";
import { FaInstagram, FaLocationArrow, FaPhone, FaTiktok, FaYoutube } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-600/50 mt-auto px-4 md:px-0 py-8">
            <div className="flex flex-col lg:flex-row justify-between lg:h-56 gap-8 lg:gap-12 container mb-6 mx-auto max-w-7xl">
                
                {/* Logo and Contact Info Section */}
                <div className="flex flex-col w-full lg:w-64">
                    <div className="relative overflow-hidden w-56 mx-auto lg:mx-0">
                        <Image src={LOGO} alt="logo" width={300} height={50} className="object-cover shadow-md"/>
                    </div>
                    <div className="flex flex-col gap-2 mt-4 text-center lg:text-left">
                        <div className="flex gap-4 justify-center lg:justify-start">
                            <span className="text-emerald-500 font-light mt-4 flex-shrink-0"><ImLocation2 size={15}/></span>
                            <span className="mt-2">
                                <h3 className="text-md font-normal text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit.</h3>
                            </span>
                        </div>
                        <div className="flex gap-4 justify-center lg:justify-start">
                            <span className="text-emerald-500 font-light mt-1 flex-shrink-0"><FaPhone size={15}/></span>
                            <span>
                                <p className="text-sm font-normal text-white">+2340818#######8</p>
                            </span>
                        </div>
                        <div className="flex gap-4 justify-center lg:justify-start">
                            <span className="text-emerald-500 font-light mt-1 flex-shrink-0"><MdEmail size={15}/></span>
                            <span>
                                <p className="text-sm font-normal text-white">contact@eats&drinks.ng</p>
                            </span>
                        </div>
                        <div className="flex gap-4 justify-center lg:justify-start">
                            <span className="text-emerald-500 font-light mt-1 flex-shrink-0"><FaLocationArrow size={15}/></span>
                            <span className="uppercase">
                                <Link href={"/"} className="text-sm font-medium text-emerald-600">Visit our store</Link>
                            </span>
                        </div>
                    </div>
                </div>
                
                {/* Links Section */}
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 lg:gap-18 w-full lg:w-auto">
                    
                    {/* Useful Links */}
                    <div className="text-white text-center sm:text-left">
                        <h1 className="uppercase text-xl lg:text-2xl font-semibold">useful links</h1>
                        <ul className="mt-6 lg:mt-8 text-md font-light space-y-3 lg:space-y-4 cursor-pointer">
                            <Link href={"/"}><li className="hover:text-emerald-400 transition-colors duration-300">Home</li></Link>
                            <Link href={"/menu"}><li className="hover:text-emerald-400 transition-colors duration-300">Menu</li></Link>
                            <Link href={"/events"}><li className="hover:text-emerald-400 transition-colors duration-300">Events</li></Link>
                            <Link href={"/about"}><li className="hover:text-emerald-400 transition-colors duration-300">About Us</li></Link>
                            <Link href={"/contact"}><li className="hover:text-emerald-400 transition-colors duration-300">Contact Us</li></Link>
                        </ul>
                    </div>

                    {/* More Links */}
                    <div className="text-white text-center sm:text-left">
                        <h1 className="uppercase text-xl lg:text-2xl font-semibold">more links</h1>
                        <ul className="mt-6 lg:mt-8 text-md font-light space-y-3 lg:space-y-4 cursor-pointer">
                            <Link href={"/"}><li className="hover:text-emerald-400 transition-colors duration-300">Music</li></Link>
                            <Link href={"/"}><li className="hover:text-emerald-400 transition-colors duration-300">Art Gallery</li></Link>
                            <Link href={"/"}><li className="hover:text-emerald-400 transition-colors duration-300">Legal Notice</li></Link>
                            <Link href={"/"}><li className="hover:text-emerald-400 transition-colors duration-300">Private Events</li></Link>
                            <Link href={"/"}><li className="hover:text-emerald-400 transition-colors duration-300">Photo/Video Gallery</li></Link>                        
                        </ul>
                    </div>
                </div>

                {/* Social Media Section */}
                <div className="text-white text-center lg:text-left w-full lg:w-auto">
                    <h1 className="uppercase text-xl lg:text-2xl font-semibold">get active</h1>
                    <p className="text-md mt-6 lg:mt-8 font-light">Interact with us on our socials...</p>
                    <div className="flex gap-6 mt-4 justify-center lg:justify-start">
                        <div className="cursor-pointer hover:scale-110 transition-transform duration-300">
                            <FaInstagram size={40} className="text-md font-light bg-black/30 text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors duration-300"/>
                        </div>
                        <div className="cursor-pointer hover:scale-110 transition-transform duration-300">
                            <FaTiktok size={40} className="text-md font-light bg-black/30 text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors duration-300"/>
                        </div>
                        <div className="cursor-pointer hover:scale-110 transition-transform duration-300">
                            <FaYoutube size={40} className="text-md font-light bg-black/30 text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors duration-300"/>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Section */}
            <div className="mt-8 lg:mt-auto border-t border-white/50 text-white">
                <div className="flex flex-col md:flex-row container mx-auto max-w-7xl mt-8 items-center space-y-4 md:space-y-0 justify-center text-center md:justify-between">
                    <p className="text-sm lg:text-base">copyright &copy; 2025 Eats & Drinks Lagos</p>
                    <p className="text-sm lg:text-base">Powered by wildcardcal.pro</p>
                </div>
            </div>
        </footer>
    )
}