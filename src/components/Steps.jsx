import React from 'react'

const Steps = () => {
  return (
    <div>
      <section className="py-16 px-6 bg-[#f5f7ee] text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-green-900 px-4">
          Steps to start taking care of your plants
        </h2>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          The right solution for the care of green and smart plants
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 px-4 sm:px-10 max-w-6xl mx-auto">
          <div className="flex flex-col items-center space-y-4 p-4 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 bg-green-900 rounded-full flex items-center justify-center">
              <i className="ri-drop-line text-white text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-green-900">Humidity Control</h3>
            <p className="text-gray-600 text-sm text-center max-w-xs">
              Effective humidity control is essential for properly caring for plants,
              ensuring optimal growth and overall health
            </p>
          </div>

          <div className="flex flex-col items-center space-y-4 p-4 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 bg-green-900 rounded-full flex items-center justify-center">
              <i className="ri-bug-line text-white text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-green-900">Pest Anticipation</h3>
            <p className="text-gray-600 text-sm text-center max-w-xs">
              Implementing proactive pest anticipation measures is essential to safeguard
              and nurture the well-being of plants.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-4 p-4 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 bg-green-900 rounded-full flex items-center justify-center">
              <i className="ri-scissors-line text-white text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-green-900">Pruning Weeds</h3>
            <p className="text-gray-600 text-sm text-center max-w-xs">
              Taking care of plants involves diligently managing unwanted growth to ensure
              their well-being
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-12 md:px-16 lg:px-40 py-16 bg-[#f3f5e9]">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=60" 
              alt="plants" 
              className="w-full h-64 sm:h-80 md:h-full object-cover"
            />
          </div>

          <div className="p-8 sm:p-12 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-green-900 leading-snug">
              Come with us how to grow your plants to be better and healthier
            </h2>

            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
              Join us on a journey to learn the art of growing healthier and 
              more vibrant plants. We're here to share tips and insights that 
              will help you nurture your garden to its fullest potential. Come 
              along with us, and let's explore the simple yet effective ways to 
              make your plants thrive, naturally.
            </p>

            <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full flex items-center gap-2 w-fit transition-colors cursor-pointer">
              Read More
              <span className="bg-white text-orange-500 rounded-full w-5 h-5 flex items-center justify-center text-sm font-bold">
                ➜
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Steps