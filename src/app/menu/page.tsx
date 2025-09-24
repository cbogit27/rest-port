import DrinkLayout from "./components/DrinksLayout";
import FoodLayout from "./components/FoodLayout";

export default function Menu(){
    return (
        <main className="h-full">
            <FoodLayout/>
            <DrinkLayout/>
        </main>
    )
}