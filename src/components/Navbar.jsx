import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Navber = () => {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".logo", { 
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Only animate on screen sizes where these are visible
      if (window.innerWidth >= 768) {
        gsap.from(".menu-item", {
          opacity: 0,
          y: -20,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
        });

        gsap.from(".icons button", {
          opacity: 0,
          y: -15,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
        });
      }
    }, navRef);

    return () => ctx.revert(); // cleanup on component unmount
  }, []);

  return (
    <div className="bg-green-900 relative">
      <nav
        ref={navRef}
        className="flex items-center justify-between px-6 md:px-10 py-5 bg-green-900 text-white"
      >
        {/* Logo */}
        <div className="flex items-center space-x-2 z-50">
          <img src="pngtree-vector-image.png" className="w-8" alt="logo" />
          <h1 className="font-semibold text-lg logo">Plants Avenue</h1>
        </div>

        {/* Menu (Desktop) */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium">
          {["Home", "Shop", "About", "Blog", "Contact"].map((item, index) => (
            <li key={index} className="menu-item">
              <a href="#" className="hover:text-green-300 transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Icons (Desktop) */}
        <div className="hidden md:flex space-x-5 icons">
          <button className="hover:text-green-300 transition-colors cursor-pointer"><i className="ri-heart-line"></i></button>
          <button className="hover:text-green-300 transition-colors cursor-pointer"><i className="ri-mail-line"></i></button>
          <button className="hover:text-green-300 transition-colors cursor-pointer"><i className="ri-contacts-line"></i></button>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none z-50 hover:text-green-300 transition-colors cursor-pointer"
        >
          <i className={isOpen ? "ri-close-line text-2xl" : "ri-menu-line text-2xl"}></i>
        </button>

        {/* Mobile Menu (Overlay/Dropdown) */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-green-900 border-t border-green-800 flex flex-col items-center py-8 space-y-6 md:hidden z-40 shadow-xl transition-all duration-300 ease-in-out">
            <ul className="flex flex-col items-center space-y-5 text-base font-medium w-full">
              {["Home", "Shop", "About", "Blog", "Contact"].map((item, index) => (
                <li key={index} className="w-full text-center">
                  <a
                    href="#"
                    onClick={() => setIsOpen(false)}
                    className="hover:text-green-300 transition-colors block py-2"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex space-x-8 pt-6 border-t border-green-800 w-1/2 justify-center">
              <button onClick={() => setIsOpen(false)} className="hover:text-green-300 transition-colors"><i className="ri-heart-line text-xl"></i></button>
              <button onClick={() => setIsOpen(false)} className="hover:text-green-300 transition-colors"><i className="ri-mail-line text-xl"></i></button>
              <button onClick={() => setIsOpen(false)} className="hover:text-green-300 transition-colors"><i className="ri-contacts-line text-xl"></i></button>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navber;
