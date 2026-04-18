import { DrinksMenu } from "@/index";
import Dots from "./Dots";
import Line from "./Line";

export default function DrinkLayout() {
  return (
    <main>
      {/* Hero Section */}
      <section className="sticky top-0 z-0 h-[500px] w-full overflow-hidden">
        <div className="absolute inset-x-0 -top-50 bottom-0 z-0 bg-[url('/img/drinks.jpg')] bg-cover bg-no-repeat">
          <div className="absolute inset-0 bg-black/30"></div>
          {/* <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl text-white font-extrabold uppercase">drinks menu</h1>
          </div> */}
        </div>
      </section>

      {/* Scrollable Content Section */}
      <section className="relative z-10 bg-white pt-20 pb-32">
        <div className="container mx-auto max-w-7xl space-y-16 px-4">
            <div className="text-center justify-center space-y-4 py-4">
                <h1 className="text-4xl text-black font-extrabold uppercase">drinks menu</h1>
            <p className="text-xl text-gray-700 font-ight uppercase">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi, consequatur!</p>
            </div>
            {/* Small Bites */}
          <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">signature cocktails</h2>
            <Line/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {DrinksMenu.signatureCocktails.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg md:text-xl font-normal text-gray-700 uppercase">{item.name}</h3>
                    <Dots />
                  </div>
                  <p className="text-gray-500">{item.desc}</p>
                  {/* <p className="text-gray-800 font-semibold">₦{item.price}.00</p> */}
                </div>
              ))}
            </div>
          </div>

          {/* Pizzas */}
          <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">cocktails</h2>
            <Line/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {DrinksMenu.cocktails.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg md:text-xl font-normal text-gray-700 uppercase">{item.name}</h3>
                    <Dots />
                  </div>
                  <p className="text-gray-500">{item.desc}</p>
                  <p className="text-gray-800 font-semibold">₦{item.price}.00</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pastas */}
          <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">red wine</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {DrinksMenu.redWine.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg md:text-xl font-normal text-gray-700">{item.name}</h3>
                    <Dots />
                  </div>
                  {/* <p className="text-gray-500">{item.desc}</p>
                  <p className="text-gray-800 font-semibold">₦{item.price}.00</p> */}
                </div>
              ))}
            </div>
          </div>

          {/* Main */}
          {/* <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">main</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EatsMenu.main.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-normal text-gray-700">{item.name}</h3>
                    <Dots />
                  </div>
                  <p className="text-gray-500">{item.desc}</p>
                  <p className="text-gray-800 font-semibold">₦{item.price}.00</p>
                </div>
              ))}
            </div>
          </div> */}
        </div>
      </section>
    </main>
  );
}
