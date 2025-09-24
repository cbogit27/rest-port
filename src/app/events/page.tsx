import MotionWrapper from "@/components/MotionWrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Events"
}

export default function Events(){
    return (      
         <MotionWrapper>
            <main className="h-screen">events page</main>
         </MotionWrapper>
    )
}