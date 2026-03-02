import React from 'react'

const Grow = () => {
  return (
    <section className="w-full bg-[#063d2e] py-16 px-30 flex items-center justify-between">

      <div className="text-white space-y-4">
        <h1 className="text-5xl font-bold leading-snug">
          Grow Plant For <br /> A Better Life
        </h1>
      </div> 


        <div className="relative flex items-center">

        <div className="w-72 h-72 bg-white rounded-full flex items-center justify-center">
          <img 
            src="image-5.png" 
            alt="Plant" 
            className="rounded-xl" 
          />
        </div>

        <div className="absolute -left-20 bottom-5 w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-lg border-3 border-green-900">
          <img 
            src="image-4.png" 
            alt="Plant" 
            className="rounded-xl" 
          />
        </div>

      </div>

      <div>
        <p className="text-gray-300 w-80">
          Cultivating plants enhances well-being and contributes to a healthier 
          environment, fostering a more fulfilling life
        </p>

        <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full flex items-center gap-2">
          Read More
          <span className="bg-white text-orange-500 rounded-full w-5 h-5 flex items-center justify-center text-sm">
            ➜
          </span>
        </button>
      </div>
      

    </section>
  )
}

export default Grow;
