import { useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";

const Settings = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/settings" || location.pathname === "/settings/") {
      navigate("profile", { replace: true });
    }
  }, [location.pathname, navigate]);
  return (
    <div className="h-screen bg-linear-to-br from-[#020618] via-[#162456] to-[#0f172b]">
      <nav className="flex gap-8 items-end p-4">
        <NavLink
          to="profile"
          className={({ isActive }) =>
            isActive
              ? "text-white pb-2 border-b-2 border-[#cfe8ff]"
              : "text-white/60 pb-2"
          }
        >
          Profile
        </NavLink>

        <NavLink
          to="password"
          className={({ isActive }) =>
            isActive
              ? "text-white pb-2 border-b-2 border-[#cfe8ff]"
              : "text-white/60 pb-2"
          }
        >
          Password Settings
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
};

export default Settings;
