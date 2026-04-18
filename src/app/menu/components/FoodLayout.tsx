import { EatsMenu } from "@/index";
import Dots from "./Dots";
import Line from "./Line";

export default function FoodLayout() {
  return (
    <main>
      {/* Hero Section */}
      <section className="sticky top-0 z-0 h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[url('/img/good-eat.jpg')] bg-cover bg-no-repeat">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl text-white font-extrabold uppercase">eats menu</h1>
          </div>
        </div>
      </section>

      {/* Scrollable Content Section */}
      <section className="relative z-10 bg-white pt-20 pb-32">
        <div className="container mx-auto max-w-7xl space-y-16 px-4">
            <p className="p-4 text-xl font-normal text-gray-600 text-center justify-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum, quos!</p>
          {/* Small Bites */}
          <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">small bites</h2>
            <Line/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EatsMenu.smallBites.map((item) => (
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

          {/* Pizzas */}
          <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">pizzas</h2>
            <Line/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EatsMenu.pizzas.map((item) => (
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
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">pastas</h2>
            <Line/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EatsMenu.pastas.map((item) => (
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

          {/* Main */}
          <div>
            <h2 className="uppercase text-3xl text-black font-extrabold mb-6 text-center justify-center">main</h2>
            <Line/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EatsMenu.main.map((item) => (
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
        </div>
      </section>
    </main>
  );
}
