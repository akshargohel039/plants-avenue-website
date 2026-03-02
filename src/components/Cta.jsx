import React from "react";

const Cta = () => {
  return (
    <section className="bg-[#e3e7df] py-12">
      <h2 className="text-center text-2xl font-semibold text-green-900 mb-8">
        Follow us on Instagram
      </h2>

      <div className="flex justify-center gap-9 flex-wrap px-4">

        {/* Image URL */}
        {[
          "https://i.pinimg.com/736x/ff/5e/50/ff5e50d6e0a42c49561778f5d71d1fc2.jpg",
          "https://i.pinimg.com/736x/ff/5e/50/ff5e50d6e0a42c49561778f5d71d1fc2.jpg",
          "https://i.pinimg.com/736x/ff/5e/50/ff5e50d6e0a42c49561778f5d71d1fc2.jpg",
          "https://i.pinimg.com/736x/ff/5e/50/ff5e50d6e0a42c49561778f5d71d1fc2.jpg",
        ].map((img, index) => (
          <div
            key={index}
            className="w-50 h-50 overflow-hidden rounded-xl shadow-md"
          >
            <img
              src={img}
              alt={`Instagram Plant ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

      </div>
    </section>
  );
};

export default Cta;
