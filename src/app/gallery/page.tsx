import MotionWrapper from "@/components/MotionWrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Gallery"
}

export default function Gallery(){
    return (      
         <MotionWrapper>
            <main className="h-screen">gallery page</main>
         </MotionWrapper>
    )
}