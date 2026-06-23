import React from 'react'

const Hero = () => { 
  return (
    <div className="bg-green-900">
      <section className="w-full min-h-screen bg-gradient-to-r from-green-900 to-green-800 flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-12 md:px-16 py-24 md:py-0 gap-12 md:gap-0">

        <div className="w-full md:w-1/2 text-white space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Bring The Nature <br />
            Close To You
          </h1>

          <p className="text-gray-200 max-w-md text-sm sm:text-base">
            Enhance your space with our indoor and herb plants.
            Experience the calming effect of greenery, right at home.
          </p>

          <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors cursor-pointer">
            Discover Now
            <span className="bg-white text-orange-500 rounded-full w-5 h-5 flex items-center justify-center text-sm font-bold">
              ➜
            </span>
          </button>
        </div>

        <div className="w-full md:w-1/2 relative flex justify-center mt-6 md:mt-0">
          <div className="bg-white w-[260px] h-[370px] sm:w-[350px] sm:h-[500px] rounded-t-full"></div>

          <img 
            src="https://i.pinimg.com/736x/ba/78/78/ba7878459ecb07a93ce478ad58dde357.jpg"
            className="absolute bottom-0 h-[330px] sm:h-[450px] object-contain"
            alt="plant"
          />

          <div className="absolute left-6 top-16 sm:left-22 sm:top-40 bg-orange-500 text-white rounded-full px-5 py-3 sm:px-6 sm:py-4 shadow-lg text-center">
            <span className="block text-xs sm:text-sm">Price</span>
            <span className="text-base sm:text-lg font-bold">$8</span>
          </div>
        </div>

      </section>
    </div>
  )
}

export default Hero