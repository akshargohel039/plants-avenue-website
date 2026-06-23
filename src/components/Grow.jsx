import React from 'react'

const Grow = () => {
  return (
    <section className="w-full bg-[#063d2e] py-16 px-6 sm:px-12 md:px-16 lg:px-30 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">

      <div className="text-white space-y-4 text-center lg:text-left w-full lg:w-1/3">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug">
          Grow Plant For <br /> A Better Life
        </h1>
      </div> 

      <div className="relative flex items-center justify-center my-4 lg:my-0 scale-90 sm:scale-100">
        <div className="w-56 h-56 sm:w-72 sm:h-72 bg-white rounded-full flex items-center justify-center">
          <img 
            src="image-5.png" 
            alt="Plant" 
            className="rounded-xl w-40 h-40 sm:w-52 sm:h-52 object-contain" 
          />
        </div>

        <div className="absolute -left-10 sm:-left-20 bottom-3 w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-full flex items-center justify-center shadow-lg border-3 border-green-900">
          <img 
            src="image-4.png" 
            alt="Plant" 
            className="rounded-xl w-24 h-24 sm:w-30 sm:h-30 object-contain" 
          />
        </div>
      </div>

      <div className="text-center lg:text-left flex flex-col items-center lg:items-start max-w-sm w-full lg:w-1/3">
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Cultivating plants enhances well-being and contributes to a healthier 
          environment, fostering a more fulfilling life.
        </p>

        <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors cursor-pointer">
          Read More
          <span className="bg-white text-orange-500 rounded-full w-5 h-5 flex items-center justify-center text-sm font-bold">
            ➜
          </span>
        </button>
      </div>

    </section>
  )
}

export default Grow;
