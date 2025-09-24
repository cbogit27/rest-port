import MotionWrapper from "@/components/MotionWrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us"
}

export default function Contact(){
    return (      
         <MotionWrapper>
            <main className="h-screen">contact page</main>
         </MotionWrapper>
    )
}