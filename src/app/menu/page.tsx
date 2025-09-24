import MotionWrapper from "@/components/MotionWrapper";
import DrinkLayout from "./components/DrinksLayout";
import FoodLayout from "./components/FoodLayout";

export default function Menu(){
    return (
        <MotionWrapper>
            <main className="h-full">
            <FoodLayout/>
            <DrinkLayout/>
        </main>
        </MotionWrapper>
    )
}