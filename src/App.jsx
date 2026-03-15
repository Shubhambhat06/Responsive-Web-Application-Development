import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        <div className="flex flex-row flex-wrap w-full bg-black border-b border-gray-700">
          <div className="flex ml-24 mr-4 my-2 w-24 items-center">
            <img src="https://i.postimg.cc/Yqfz8C0x/odeyssey-abroad-white.png" alt="Logo" />
          </div>
          <div className="flex py-5 w-32 items-center">
            <img src="https://i.postimg.cc/Gp759kg9/text-lw.png" alt="Text" />
          </div>
          <div className="flex flex-grow items-center justify-end gap-10 mr-24 text-lg font-medium">
            <button className="text-gray-300 hover:text-white transition-colors duration-150">Overview</button>
            <button className="text-gray-300 hover:text-white transition-colors duration-150">Destinations</button>
            <button className="text-gray-300 hover:text-white transition-colors duration-150">Currency Converter</button>
            <button className="text-gray-300 hover:text-white transition-colors duration-150">Contact Us</button>
          </div>
        </div>

        <div className="flex flex-col items-center mt-8 pb-10">
          <div className="w-[80%] bg-gray-800 rounded-t-md text-white shadow-md">
            <div className="text-4xl font-bold text-center mt-2 py-4">
              <p>Overview</p>
            </div>
          </div>
          <div className="bg-gray-700 w-[80%] rounded-b-md text-gray-300 shadow-md px-8 py-6">
            <p className="text-lg text-center">
              Odyssey Abroad, headquartered in India, offers exceptional international travel packages,
              focusing exclusively on destinations across the globe. Each journey is thoughtfully crafted to
              provide travelers with unique cultural encounters, scenic landscapes, and iconic landmarks.
              From vibrant cityscapes to serene natural beauty, Odyssey Abroad ensures an immersive
              experience tailored to every traveler's dream. Discover the world with ease and let your next
              adventure become an unforgettable memory with Odyssey Abroad.
            </p>
          </div>
        </div>

        <div className="flex flex-col w-[85%] mx-auto justify-center items-center bg-gray-800 shadow-md p-6 rounded-t-md mt-6">
          <div>
            <b className="text-4xl text-center text-white">Destinations</b>
          </div>
        </div>

        <div className="flex flex-row flex-wrap items-center justify-around pt-3 pb-6 bg-gray-700 w-[85%] mx-auto rounded-b-md">
        <div className="flex flex-row flex-wrap items-center justify-around pt-3 pb-6 bg-gray-700 w-[85%] mx-auto rounded-b-md">

          <div className="flex flex-col items-center justify-center pt-3 hover:scale-105 shadow-lg transition-transform duration-150 bg-gray-800 rounded-md">
            <button>
              <p className="text-lg bg-gray-900 py-2 w-72 text-center font-semibold rounded-t-md text-white">Kyoto, Japan</p>
              <img src="https://i.postimg.cc/QtRNjx6F/kyoto.png" className="w-72" alt="Kyoto" />
              <p className="text-sm bg-gray-900 py-2 w-72 text-center font-semibold rounded-b-md text-gray-300 shadow-md">Explore Japan with us!</p>
            </button>
          </div>

          <div className="flex flex-col items-center justify-center pt-3 hover:scale-105 shadow-lg transition-transform duration-150 bg-gray-800 rounded-md">
            <button>
              <p className="text-lg bg-gray-900 py-2 w-72 text-center font-semibold rounded-t-md text-white">Paris, France</p>
              <img src="https://i.postimg.cc/j5WdVJhV/paris.png" className="w-72" alt="Paris" />
              <p className="text-sm bg-gray-900 py-2 w-72 text-center font-semibold rounded-b-md text-gray-300 shadow-md">Explore France with us!</p>
            </button>
          </div>

          <div className="flex flex-col items-center justify-center pt-3 hover:scale-105 shadow-lg transition-transform duration-150 bg-gray-800 rounded-md">
            <button>
              <p className="text-lg bg-gray-900 py-2 w-72 text-center font-semibold rounded-t-md text-white">Bali, Indonesia</p>
              <img src="https://i.postimg.cc/vm2HSvfL/bali.png" className="w-72" alt="Bali" />
              <p className="text-sm bg-gray-900 py-2 w-72 text-center font-semibold rounded-b-md text-gray-300 shadow-md">Explore Indonesia with us!</p>
            </button>
          </div>
        </div>
        </div>

        <div className="mt-8 bg-gray-800 text-gray-100 font-source text-3xl px-10 py-8">
          <p className="pb-3 font-semibold text-center border-b border-gray-600">About Us</p>
          <p className="pt-3 text-center text-lg font-light text-gray-300">
            Final project for PESU IO, Odyssey Abroad, a travel company based in India,
            by name1, name2, and name3 with SRNs SRN1, SRN2, and SRN3 respectively.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
