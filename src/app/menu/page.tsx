import MotionWrapper from "@/components/MotionWrapper";
import DrinkLayout from "./components/DrinksLayout";
import FoodLayout from "./components/FoodLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Menu"
}


export default function Menu(){
    return (
        <MotionWrapper>
            <main>
            <FoodLayout/>
            <DrinkLayout/>
        </main>
        </MotionWrapper>
    )
}