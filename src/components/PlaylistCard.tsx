import Image from "next/image";
import JAM from '../../public/img/jamming.jpg'
import { FaSpotify } from "react-icons/fa6";


export default function PlaylistCard(){
    return (
        <section className="md:py-8 bg-black relative z-10">
            <div className="relative flex flex-col-reverse md:justify-end">
                <div className="bg-white md:absolute md:ml-36 md:-left-10 md:top-30 md:z-30 w-[510px] h-[300px] md:w-[480px] md:h-[400px] flex items-center justify-center shadow-md shadow-black">
                    <div className="text-start justify-center px-3 md:px-6 space-y-3 md:space-y-6">
                        <h1 className="text-2xl font-extrabold text-black uppercase tracking-tight">Lorem ipsum dolor sit amet consectetur adipisicing.</h1>
                        <p className="text-md font-medium text-gray-400 tracking-tighter">Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit dolor delectus iure!</p>
                        <button className="flex bg-black text-white rounded-3xl px-6 py-2 gap-3 cursor-pointer">
                            <p className="text-md  font-normal tracking-wider uppercase">listen now</p>
                            <FaSpotify size={25} className="text-sm text-emerald-500"/>
                        </button>
                        </div>
                </div>
                <div className="relative w-[510px] md:w-[1200px] h-[300px] md:h-[600px] overflow-hidden md:py-12 items-center justify-center md:items-end md:justify-end md:ml-78">
                    <Image src={JAM} width={1400} height={150} alt="image" className="object-cover"/>
                </div>

            </div>
        </section>
    )
}