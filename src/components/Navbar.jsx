import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Navber = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".logo", { 
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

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
    }, navRef);

    return () => ctx.revert(); // cleanup on component unmount
  }, []);

  return (
    <div className="bg-green-900">
      <nav
        ref={navRef}
        className="flex items-center justify-between px-10 py-5 bg-green-900 text-white"
      >
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="pngtree-vector-image.png" className="w-8" alt="logo" />
          <h1 className="font-semibold text-lg logo">Plants Avenue</h1>
        </div>

        {/* Menu */}
        <ul className="flex ml-80 space-x-8 text-sm font-medium">
          {["Home", "Shop", "About", "Blog", "Contact"].map((item, index) => (
            <li key={index} className="menu-item">
              <a href="#" className="hover:text-green-300">
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="flex space-x-5 icons">
          <button><i className="ri-heart-line"></i></button>
          <button><i className="ri-mail-line"></i></button>
          <button><i className="ri-contacts-line"></i></button>
        </div>
      </nav>
    </div>
  );
};

export default Navber;
