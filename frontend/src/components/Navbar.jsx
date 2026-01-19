import React from "react";
import { IoMenu } from "react-icons/io5";
import { FaApple, FaRegUser } from "react-icons/fa";
import { NavbarData } from "../data/MockData";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="text-white py-5"
    >
      <div className="container flex items-center justify-between fixed">
        {/* Logo */}
        <div className="flex items-center gap-2 text-3xl font-semibold">
          <FaApple />
          AirPods Max
        </div>
        {/* Menu */}
        <div className="hidden md:block">
          <ul className="flex items-center gap-4">
            {NavbarData.map((item) => {
              return (
                <li key={item.id}>
                  {" "}
                  <a
                    href={item.link}
                    className="inline-block px-3 py-2 uppercase text-base"
                  >
                    {item.title}
                  </a>
                </li>
              );
            })}
            <button className="text-xl ps-14">
              <FaRegUser />
            </button>
          </ul>
        </div>
        {/* Mobile Menu */}
        <div className="md:hidden">
          <IoMenu className="text-4xl" />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
