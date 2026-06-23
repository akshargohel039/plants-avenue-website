import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#083B2E] text-white py-12 px-6">
      
      {/* CTA Section */}
      <div className="text-center mb-12">
        <h2 className="text-lg font-semibold leading-relaxed">
          Stay In The Loop With Special Offers,<br />
          Plant Parenting Tips, & More.
        </h2>

        <div className="mt-6 flex justify-center">
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-2 w-64 bg-[#2D4B3A] text-sm text-white outline-none"
          />
          <button className="bg-[#C96F40] px-4 flex items-center justify-center">
            <i className="ri-send-plane-fill text-white text-xl"></i>
          </button>
        </div>
      </div>

      <hr className="border-gray-600 mb-10" />

      {/* Footer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        
        {/* Contact */}
        <div>
          <p>123 Hello Street, CA<br />8034, Ahm</p>
          <p className="mt-3">+91 98249 78910</p>
          <p>plants.ave@gmail.com</p>
        </div>

        {/* Center Text */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Plants Avenue</h3>
          <p className="text-sm">
            Caring for plants enhances your space with life.
            Whether it's a small herb garden or thriving jungle, nurturing your plants
            rewards you with greenery and serenity.
          </p>

          <div className="flex justify-center md:justify-start gap-4 mt-4">
            <i className="ri-instagram-line text-xl hover:text-orange-400 transition-colors cursor-pointer"></i>
            <i className="ri-facebook-fill text-xl hover:text-orange-400 transition-colors cursor-pointer"></i>
            <i className="ri-youtube-fill text-xl hover:text-orange-400 transition-colors cursor-pointer"></i>
          </div>
        </div>

        {/* Links */}
        <div className="space-y-2">
          <h4 className="font-semibold mb-2">Pages</h4>
          <p>Home</p>
          <p>Shop</p>
          <p>About</p>
          <p>Blog</p>
          <p>Contact</p>
        </div>
      </div>

      <hr className="border-gray-600 mt-10 mb-6" />

      {/* Bottom */}
      <div className="text-center text-sm text-gray-300">
        © 2023 PLANTS AVENUE | ALL RIGHTS RESERVED <br />
        DESIGN BY I.A
      </div>
    </footer>
  );
};

export default Footer;
