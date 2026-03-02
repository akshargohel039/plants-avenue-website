import React from 'react'

const Product = () => {
    return (
        <div>
           <section className="px-16 py-16 flex flex-col items-center text-center">

 
  <div>
    <h1 className="text-green-900 text-[40px] font-bold inline-block border-b-4 border-green-500 pb-2">
      Our Products
    </h1>
  </div>

  
  <div className="mt-6 flex gap-6">
    <button className="bg-green-900 text-white px-5 py-2 rounded-full">WHAT'S NEW</button>
    <button className="px-5 py-2 text-green-900 font-semibold border-2 rounded-full">BEST SELLERS</button>
    <button className="px-5 py-2 text-green-900 font-semibold border-2 rounded-full">CUSTOMER FAVORITES</button>
  </div>

</section>


<div className="px-40 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

    <div className="p-4 cursor-pointer">
      <img
        className="w-full rounded-xl bg-[#72c18f]"
        src="image-3.png"
        alt="Plant"
      />
      <h2 className="mt-3 font-semibold text-lg">Homalomena Rubescens</h2>
      <p className="text-orange-500 font-semibold">$4.00</p>
    </div>

    <div className="p-4 cursor-pointer hover:shadow-xl duration-300">
      <img
        className="w-full rounded-xl bg-gray-100"
        src="image-3.png"
        alt="Plant"
      />
      <h2 className="mt-3 font-semibold text-lg">Licuala Grandis</h2>
      <p className="text-orange-500 font-semibold">$4.00</p>
    </div>

    <div className="p-4 cursor-pointer hover:shadow-xl duration-300">
      <img
        className="w-full rounded-xl bg-gray-100"
        src="image-3.png"
        alt="Plant"
      />
      <h2 className="mt-3 font-semibold text-lg">Fiddle Leaf Fig</h2>
      <p className="text-orange-500 font-semibold">$4.00</p>
    </div>

    <div className="p-4 cursor-pointer hover:shadow-xl duration-300">
      <img
        className="w-full rounded-xl bg-gray-100"
        src="image-3.png"
        alt="Plant"
      />
      <h2 className="mt-3 font-semibold text-lg">Homalomena Rubescens</h2>
      <p className="text-orange-500 font-semibold">$4.00</p>
    </div>

    <div className="p-4 cursor-pointer hover:shadow-xl duration-300">
      <img
        className="w-full rounded-xl bg-gray-100"
        src="image-3.png"
        alt="Plant"
      />
      <h2 className="mt-3 font-semibold text-lg">Licuala Grandis</h2>
      <p className="text-orange-500 font-semibold">$4.00</p>
    </div>

    <div className="p-4 cursor-pointer hover:shadow-xl duration-300">
      <img
        className="w-full rounded-xl bg-gray-100"
        src="image-3.png"
        alt="Plant"
      />
      <h2 className="mt-3 font-semibold text-lg">Fiddle Leaf Fig</h2>
      <p className="text-orange-500 font-semibold">$4.00</p>
    </div>

  </div>

        </div>
    
  )
}

export default Product