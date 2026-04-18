import Image from "next/image";
import JAM from '../../public/img/jamming.jpg'
import { FaSpotify } from "react-icons/fa6";


export default function PlaylistCard(){
    return (
        <section className="relative z-10 bg-black md:py-8">
            <div className="relative mx-auto flex max-w-7xl flex-col-reverse md:justify-end">
                <div className="flex min-h-[300px] w-full items-center justify-center bg-white shadow-md shadow-black md:absolute md:-left-10 md:top-30 md:z-30 md:ml-36 md:h-[400px] md:w-[480px]">
                    <div className="justify-center space-y-3 px-5 text-start md:space-y-6 md:px-6">
                        <h1 className="text-2xl font-extrabold text-black uppercase tracking-tight">Lorem ipsum dolor sit amet consectetur adipisicing.</h1>
                        <p className="text-md font-medium text-gray-400 tracking-tighter">Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit dolor delectus iure!</p>
                        <button className="flex bg-black text-white rounded-3xl px-6 py-2 gap-3 cursor-pointer">
                            <p className="text-md  font-normal tracking-wider uppercase">listen now</p>
                            <FaSpotify size={25} className="text-sm text-emerald-500"/>
                        </button>
                        </div>
                </div>
                <div className="relative h-[300px] w-full overflow-hidden md:ml-auto md:h-[600px] md:w-[calc(100%-14rem)]">
                    <Image src={JAM} fill sizes="(max-width: 768px) 100vw, 80vw" alt="image" className="object-cover"/>
                </div>

            </div>
        </section>
    )
}
