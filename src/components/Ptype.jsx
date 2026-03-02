import React from 'react'

const Ptype = () => {
  return (
    <div>
        <section className="px-16 py-16 flex gap-10 justify-center">

    <div className="bg-gray-200 rounded-xl shadow-md w-[480px] h-[220px] p-6 flex justify-between items-center">
      
      <div className="">
        <p className="text-green-900 text-lg font-bold">Big Sale Products</p>
        <h2 className="text-2xl font-semibold text-gray-800 leading-tight mt-1">
          Indoor <br /> Plants
        </h2>
        <a href="#" className="text-orange-600 text-sm font-semibold mt-3 inline-block">
          SHOP NOW
        </a>
      </div>
      
      <img 
        src="image-1.png"
        alt="Indoor Plant"
        className="h-36"
      />
    </div>

    <div className="bg-gray-200 rounded-xl shadow-md w-[480px] h-[220px] p-6 flex justify-between items-center">

      <div className="">
        <p className="text-green-900 text-lg font-bold">Top Products</p>
        <h2 className="text-2xl font-semibold text-gray-800 leading-tight mt-1">
          Herbal <br /> Plants
        </h2>
        <a href="#" className="text-orange-600 text-sm font-semibold mt-3 inline-block">
          SHOP NOW
        </a>
      </div>
      
      <img 
        src="image-2.png"
        alt="Herbal Plant"
        className="h-36"
      />
    </div>

  </section>
    </div>
  )
}

export default Ptype