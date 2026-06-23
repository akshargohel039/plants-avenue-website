import React from "react";

const Info = () => {
  return (
    <div className="bg-green-900">
      <section className="py-16 bg-green-900 text-white px-6 sm:px-12 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:space-x-12 space-y-8 md:space-y-0 w-full">
 
          {/* Box 1 */}
          <div className="flex items-start space-x-4 border-b md:border-b-0 md:border-r border-gray-600 pb-8 md:pb-0 pr-0 md:pr-10 w-full md:w-1/3">
            <i className="ri-truck-line text-4xl text-orange-400"></i>
            <div>
              <h3 className="text-lg font-semibold">Free Delivery</h3>
              <p className="text-gray-300 text-sm mt-1">
                Free shipping around the world for all orders over $120.
              </p>
            </div>
          </div>

          {/* Box 2 */}
          <div className="flex items-start space-x-4 border-b md:border-b-0 md:border-r border-gray-600 pb-8 md:pb-0 pr-0 md:pr-10 w-full md:w-1/3">
            <i className="ri-bank-card-line text-4xl text-orange-400"></i>
            <div>
              <h3 className="text-lg font-semibold">Safe Payment</h3>
              <p className="text-gray-300 text-sm mt-1">
                With our payment gateway, don’t worry about your information.
              </p>
            </div>
          </div>

          {/* Box 3 */}
          <div className="flex items-start space-x-4 w-full md:w-1/3">
            <i className="ri-service-line text-4xl text-orange-400"></i>
            <div>
              <h3 className="text-lg font-semibold">Friendly Services</h3>
              <p className="text-gray-300 text-sm mt-1">
                You have 30-day return guarantee for every single order.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Info;
