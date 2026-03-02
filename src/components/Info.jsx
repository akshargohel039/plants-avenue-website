import React from "react";

const Info = () => {
  return (
    <div className="bg-green-900">
      <section className="py-16 bg-green-900 text-white px-16">

        <div className="flex justify-between items-start space-x-12">
 
          {/* Box 1 */}
          <div className="flex items-start space-x-4 border-r border-gray-600 pr-10">
            <i className="ri-truck-line text-4xl"></i>
            <div>
              <h3 className="text-lg font-semibold">Free Delivery</h3>
              <p className="text-gray-300 text-sm">
                Free shipping around the world <br />
                for all orders over $120.
              </p>
            </div>
          </div>

          {/* Box 2 */}
          <div className="flex items-start space-x-4 border-r border-gray-600 pr-10">
            <i className="ri-bank-card-line text-4xl"></i>
            <div>
              <h3 className="text-lg font-semibold">Safe Payment</h3>
              <p className="text-gray-300 text-sm">
                With our payment gateway, <br />
                don’t worry about your information.
              </p>
            </div>
          </div>

          {/* Box 3 */}
          <div className="flex items-start space-x-4">
            <i className="ri-service-line text-4xl"></i>
            <div>
              <h3 className="text-lg font-semibold">Friendly Services</h3>
              <p className="text-gray-300 text-sm">
                You have 30-day return guarantee <br />
                for every single order.
              </p>
            </div>
          </div>

        </div>

      </section>
    </div>
  );
};

export default Info;
