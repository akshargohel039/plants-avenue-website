import React from 'react'

const Product = () => {
  return (
    <div className="pb-16">
      <section className="px-6 py-12 flex flex-col items-center text-center">
        <div>
          <h1 className="text-green-900 text-3xl sm:text-[40px] font-bold inline-block border-b-4 border-green-500 pb-2">
            Our Products
          </h1>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
          <button className="bg-green-900 text-white px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors hover:bg-green-800 cursor-pointer">WHAT'S NEW</button>
          <button className="px-5 py-2 text-green-900 font-semibold border-2 border-green-900/20 hover:border-green-900 rounded-full text-xs sm:text-sm transition-colors cursor-pointer">BEST SELLERS</button>
          <button className="px-5 py-2 text-green-900 font-semibold border-2 border-green-900/20 hover:border-green-900 rounded-full text-xs sm:text-sm transition-colors cursor-pointer">CUSTOMER FAVORITES</button>
        </div>
      </section>

      <div className="px-6 sm:px-12 md:px-20 lg:px-40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: "Homalomena Rubescens", price: "$4.00", active: true },
          { name: "Licuala Grandis", price: "$4.00", active: false },
          { name: "Fiddle Leaf Fig", price: "$4.00", active: false },
          { name: "Homalomena Rubescens", price: "$4.00", active: false },
          { name: "Licuala Grandis", price: "$4.00", active: false },
          { name: "Fiddle Leaf Fig", price: "$4.00", active: false }
        ].map((item, index) => (
          <div key={index} className="p-4 rounded-2xl cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-gray-100 bg-white">
            <img
              className={`w-full rounded-xl ${item.active ? 'bg-[#72c18f]' : 'bg-gray-100'} object-cover aspect-square`}
              src="image-3.png"
              alt={item.name}
            />
            <h2 className="mt-4 font-semibold text-lg text-gray-800">{item.name}</h2>
            <p className="text-orange-500 font-bold mt-1">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product