import { useState } from "preact/hooks";
import image1 from "./image.jpg"; // replace with your own images
import image2 from "./image.jpg";
import image3 from "./image.jpg";
import image4 from "./image.jpg";
import "./app.css";

export function App() {
  return (
    <div className="bg-sky-500/100">
      {/* Header */}
      <header className="bg-yellow-100 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl mb-4 text-yellow-900">
            Artisan Honey
          </h1>
          <p className="text-xl text-yellow-700 max-w-2xl mx-auto">
            Crafted with passion by a dedicated beekeeper.
          </p>
        </div>
      </header>

      {/* Section 1 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl text-yellow-900">
              Three Generations of Beekeeping
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our family has tended bees for over 60 years.
            </p>
          </div>
          <div className="relative">
            <img
              src={image1}
              alt="Beekeeper tending hives"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={image2}
              alt="Golden honey jar"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl text-yellow-900">
              Pure, Unfiltered Excellence
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our honey is raw and unprocessed.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl text-yellow-900">
              Nature's Perfect Architecture
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The hexagonal honeycomb is nature’s marvel.
            </p>
          </div>
          <div className="relative">
            <img
              src={image3}
              alt="Honeycomb"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Section 4 */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={image4}
              alt="Bee pollinating flowers"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl text-yellow-900">
              Guardians of the Environment
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our bees support local agriculture and biodiversity.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-yellow-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl mb-4">Experience the Difference</h3>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Every jar represents quality and sustainability.
          </p>
        </div>
      </footer>
    </div>
  );
}
