import React from "react";
import { useLocation } from "react-router";

import img1 from "../../public/image/Profile.png";

const titleMap = {
  "/": "Dashboard Overview",
  "/calllogs": "Call Logs",
  "/appointments": "Appointments",
  "/settings": "Settings",
  "/settings/profile": "Settings",
  "/settings/password": "Settings",
};

const Topbar = () => {
  const { pathname } = useLocation();
  const title = titleMap[pathname] || "Dashboard";

  return (
    <header className="topbar flex items-center justify-between  bg-[#0f1836] p-8 py-12">
      <div className="topbar-left">
        <h1 className="topbar-title text-white text-lg font-semibold">{title}</h1>
      </div>

      <div className="topbar-right flex items-center gap-4">
        <button className="notification-btn relative p-2 rounded-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button>

        <div className="profile flex items-center gap-2">
          <img src={img1} className="profile-avatar w-20 h-20 rounded-full object-cover" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
