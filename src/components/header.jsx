import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-7">
      <div className="flex justify-between items-center">
        

        <NavLink to="/" className="text-2xl font-bold">
            World Atlas
        </NavLink>
 
        <ul className="flex gap-8">
          <li className="hover:text-gray-300 cursor-pointer"><NavLink to="/">Home</NavLink></li>
          <li className="hover:text-gray-300 cursor-pointer"><NavLink to="/about">About</NavLink></li>
          <li className="hover:text-gray-300 cursor-pointer"><NavLink to="/country">Country</NavLink></li>
          <li className="hover:text-gray-300 cursor-pointer"><NavLink to="/contact">Contact</NavLink></li>
        </ul>

      </div>
    </nav>
  );
};

export default Header;
