import React from "react";
import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Dashboard Overview" },
  { to: "/calllogs", label: "Call Logs" },
  { to: "/appointments", label: "Appointments" },
  { to: "/settings", label: "Settings" },
];

const Dashboard = () => {
  return (
    <aside className="sidebar-fixed">
      <div className="sidebar-top flex justify-center items-center gap-3">
        {/* <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-linear-to-t from-[#00d4ff] to-[#00ff88]">
          <img src="/image/logo.png" alt="logo" />
        </div> */}
        <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-linear-to-t from-[#00d4ff] to-[#00ff88]"> <img src="/image/logo.png" alt="" /> </div>
      </div>

      <nav className="sidebar-nav mt-6 flex flex-col gap-3">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              isActive ? "gradient-dashboard-btn" : ""
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <button className="btn text-red-600">Log Out</button>
      </div>



    </aside>
  );
};

export default Dashboard;
