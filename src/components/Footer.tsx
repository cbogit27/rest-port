import Image from "next/image";
import LOGO from "../../public/img/logo.png"
import { ImLocation2 } from "react-icons/im";
import { FaInstagram, FaLocationArrow, FaPhone, FaTiktok, FaYoutube } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-800 mt-auto px-4 md:px-0 py-24">
            <div className="flex flex-col md:flex-row justify-between mb-4 space-y-8 container mb-8 mx-auto max-w-7xl">
                <div className="flex flex-col w-64">
                    <div className="relative overflow-hidden w-56">
                        <Image src={LOGO} alt="logo" width={300} height={50} className="object-cover shadow-md"/>
                    </div>
                    <div className="flex flex-col gap-2 mt-4">
                        <div className="flex gap-4">
                            <span className="text-emerald-500 font-light mt-4"><ImLocation2 size={15}/></span><span className="mt-2"><h3 className="text-md font-normal text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit.</h3></span>
                        </div>
                        <div className="flex gap-4">
                            <span className="text-emerald-500 font-light mt-1"><FaPhone size={15}/></span><span><p className="text-sm font-normal text-white">+2340818#######8</p></span>
                        </div>
                        <div className="flex gap-4">
                            <span className="text-emerald-500 font-light mt-1"><MdEmail size={15}/></span><span><p className="text-sm font-normal text-white">contact@eats&drinks.ng</p></span>
                        </div>
                        <div className="flex gap-4">
                            <span className="text-emerald-500 font-light mt-1"><FaLocationArrow size={15}/></span><span className="uppercase"><p className="text-sm font-medium text-emerald-600">Visit our store</p></span>
                        </div>
                    </div>
                </div>
                
                <div className="flex gap-18">
                <div className="text-white">
                    <h1 className="uppercase text-2xl font-semibold">useful links</h1>
                    <ul className="mt-8 text-md font-light space-y-4 cursor-pointer">
                        <Link href={"/"}><li>Home</li></Link>
                        <Link href={"/menu"}><li>Menu</li></Link>
                        <Link href={"/events"}><li>Events</li></Link>
                        <Link href={"/about"}><li>About Us</li></Link>
                        <Link href={"contact"}><li>Contact Us</li></Link>
                    </ul>
                </div>
                <div className="text-white">
                    <h1 className="uppercase text-2xl font-semibold">more links</h1>
                    <ul className="mt-8 text-md font-light space-y-4 cursor-pointer">
                        <Link href={"/"}><li>Music</li></Link>
                        <Link href={"/"}><li>Art Gallery</li></Link>
                        <Link href={"/"}><li>Legal Notice</li></Link>
                        <Link href={"/"}><li>Private Events</li></Link>
                        <Link href={"/"}><li>Photo/Video Gallery</li></Link>                        
                    </ul>
                </div>
                </div>
                <div className="text-white">
                    <h1 className="uppercase text-2xl font-semibold">get active</h1>
                    <p className="text-md mt-8 font-light">Interact with us on our socials...</p>
                    <div className="flex gap-6 mt-4">
                        <div className="cursor-pointer ">
                        <FaInstagram size={40} className="text-md font-light bg-black/30 rounded-full p-2"/>
                        </div>
                        <div className=" cursor-pointer">
                        <FaTiktok size={40} className="text-md font-light bg-black/30 rounded-full p-2"/>
                        </div>
                        <div className="cursor-pointer ">
                        <FaYoutube size={40} className="text-md font-light bg-black/30 rounded-full p-2"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-auto border-t border-white/50 text-white">
            <div className="flex flex-col md:flex-row  container mx-auto max-w-7xl mt-8  items-center space-y-4 justify-center text-center md:justify-between">
                <p>copyright &copy; 2025 Eats & Drinks Lagos</p>
                <p>Powered by wildcardcal.pro</p>
            </div>
            </div>
        </footer>
    )
}