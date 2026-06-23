import React from 'react'

const Ptype = () => {
  return (
    <div>
      <section className="px-6 sm:px-12 md:px-16 py-16 flex flex-col lg:flex-row gap-8 lg:gap-10 justify-center items-center">

        <div className="bg-gray-200 rounded-xl shadow-md w-full max-w-[480px] h-[220px] p-6 flex justify-between items-center transition-transform hover:scale-[1.02] duration-300">
          <div className="">
            <p className="text-green-900 text-lg font-bold">Big Sale Products</p>
            <h2 className="text-2xl font-semibold text-gray-800 leading-tight mt-1">
              Indoor <br /> Plants
            </h2>
            <a href="#" className="text-orange-600 text-sm font-semibold mt-3 inline-block hover:text-orange-700 transition-colors">
              SHOP NOW
            </a>
          </div>
          
          <img 
            src="image-1.png"
            alt="Indoor Plant"
            className="h-28 sm:h-36 object-contain"
          />
        </div>

        <div className="bg-gray-200 rounded-xl shadow-md w-full max-w-[480px] h-[220px] p-6 flex justify-between items-center transition-transform hover:scale-[1.02] duration-300">
          <div className="">
            <p className="text-green-900 text-lg font-bold">Top Products</p>
            <h2 className="text-2xl font-semibold text-gray-800 leading-tight mt-1">
              Herbal <br /> Plants
            </h2>
            <a href="#" className="text-orange-600 text-sm font-semibold mt-3 inline-block hover:text-orange-700 transition-colors">
              SHOP NOW
            </a>
          </div>
          
          <img 
            src="image-2.png"
            alt="Herbal Plant"
            className="h-28 sm:h-36 object-contain"
          />
        </div>

      </section>
    </div>
  )
}

export default Ptype