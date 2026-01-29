import React from "react";
import { NavLink } from "react-router";
import { AiOutlineHome } from "react-icons/ai";
import { IoCallOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { IoSettingsOutline } from "react-icons/io5";
import { LuLogOut } from "react-icons/lu";

const links = [
  { to: "/", label: "Dashboard", icon: <AiOutlineHome /> },
  { to: "/calllogs", label: "Call Logs", icon: <IoCallOutline /> },
  { to: "/appointments", label: "Appointments", icon: <SlCalender /> },
  { to: "/settings", label: "Settings", icon: <IoSettingsOutline /> },
];

const Navber = ({ isOpen, setIsOpen }) => {
  return (
    <aside
      className={`sidebar-fixed transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0`}
    >
      <div className="sidebar-top flex items-center justify-center py-4">
        <div className="h-12 w-12 flex items-center justify-center bg-gradient-to-t from-[#00d4ff] to-[#00ff88] rounded-xl">
          <img src="/image/logo.png" alt="logo" className="h-8 w-8" />
        </div>
      </div>

      <nav className="sidebar-nav flex-grow mt-6">
        <ul className="flex flex-col gap-2">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 p-4 rounded-lg text-base font-semibold transition-colors duration-200 ${
                    isActive
                      ? "gradient-dashboard-btn w-full "
                      : "text-gray-400 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <span className="text-2xl">{l.icon}</span>
                <span>{l.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto">
        <button className="flex items-center gap-4 p-4 rounded-lg text-base font-semibold text-red-500 hover:bg-red-500/10 w-full transition-colors duration-200">
          <span className="text-2xl"><LuLogOut /></span>
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Navber;

