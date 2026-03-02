import React from 'react'

const Hero = () => { 
  return (
    <div className="bg-green-900">
        <section className="w-full h-screen bg-gradient-to-r from-green-900 to-green-800 flex items-center px-16">

    <div className="w-1/2 text-white space-y-6">
      <h1 className="text-5xl font-bold leading-tight">
        Bring The Nature <br />
        Close To You
      </h1>

      <p className="text-gray-200 max-w-md">
        Enhance your space with our indoor and herb plants.
        Experience the calming effect of greenery, right at home.
      </p>

      <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full flex items-center gap-2">
          Discover Now
          <span className="bg-white text-orange-500 rounded-full w-5 h-5 flex items-center justify-center text-sm">
            ➜
          </span>
        </button>
      
    </div>

    <div className="w-1/2 relative flex justify-center">

      <div className="bg-white w-[350px] h-[500px] rounded-t-full"></div>

      <img 
        src="https://i.pinimg.com/736x/ba/78/78/ba7878459ecb07a93ce478ad58dde357.jpg"
        className="absolute bottom-0 h-[450px]"
        alt="plant"
      />

      <div className="absolute left-22 top-40 bg-orange-500 text-white rounded-full px-6 py-4 shadow-lg text-center">
        <span className="block text-sm">Price</span>
        <span className="text-lg font-bold">$8</span>
      </div>

    </div>
  </section>
    </div>
  )
}

export default Hero