"use client"
import { ChevronDown } from "lucide-react";
import LOGO from "../../public/img/logo.png"
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

export default function Navbar(){
    
    return (
        <nav className="container mx-auto p-8 z-0 top-0 max-w-7xl">
            <div className="hidden md:flex text-center justify-between">
                <Link href={"/"} className="mt-1">
                    <Image src={LOGO} alt="logo image" width={250} height={50}/>
                </Link>
                <div className="flex justify-between space-x-12">
                    <div>
                        <ul className="flex text-center justify-between space-x-8 mt-2 text-emerald-600 text-lg font-light">
                            <Link href={"/"}><li className="cursor-pointer p-2">Home</li></Link>
                            <Link href={"/menu"}><li className="cursor-pointer p-2">Menu</li></Link>
                            <Link href={"/events"}><li className="cursor-pointer p-2">Events</li></Link>
                            <Link href={"/gallery"}><li className="cursor-pointer p-2">Gallery</li></Link>
                            <Link href={"/contact"}><li className="flex gap-1 cursor-pointer p-2"><span>Contact Us</span> <span className="mt-1"><ChevronDown size={25} color="green"/></span></li></Link>
                        </ul>
                    </div>
                    <Link href={"/reservations"} className="p-2">
                        <button className="hover:bg-gray-800/50 text-white hover:text-emerald-600 bg-emerald-600 rounded-3xl px-6 py-2 cursor-pointer uppercase text-sm font-light">make a reservation</button>
                    </Link>
                    </div>

                    
            </div>
            
            {/* mobile nav */}
            <div className="flex flex-col md:hidden items-center justify-center p-4 space-y-4">
                <Link href={"/"} className="mt-1">
                    <Image src={LOGO} alt="logo image" width={150} height={50}/>
                </Link>
                <Link href={"/reservations"}>
                    <button className="bg-transparent hover:bg-emerald-400 text-emerald-800 hover:text-white border border-gray-200/50 rounded-3xl px-6 py-2 z-0 top-0 cursor-pointer uppercase text-sm font-normal w-100">make a reservation today</button>
                </Link>
                <div className="uppercase">open</div>
            </div>
        </nav>
    )
}