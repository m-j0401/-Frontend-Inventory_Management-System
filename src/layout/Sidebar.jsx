import React from "react";
import { NavLink } from 'react-router-dom';

const Sidebar = () => {

  return (

    <aside
      className="
      w-64
      bg-gray-900
      text-white
      min-h-screen"
    >

      <div
        className="
        p-5
        text-2xl
        font-bold"
      >
        IMS
      </div>

      <nav
        className="
        flex
        flex-col"
      >

        <NavLink
          to="/dashboard"
          className="p-4"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/products"
          className="p-4"
        >
          Products
        </NavLink>

      </nav>

    </aside>
  );
};

export default Sidebar;