import { AiOutlineBank } from "react-icons/ai";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineCurrencyExchange } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import { NavLink } from "react-router-dom";

function SideBar() {
  return (
    <div>
      <div className="flex flex-col gap-3 items-center">
        {/* Competitors */}
        <NavLink
          to="/competitors"
          className={({ isActive }) =>
            `group relative flex flex-col items-center p-3 transition-colors duration-300`
          }
        >
          <span
            className={`bg-white/80 p-2 rounded-full transition-colors duration-300 ${
              window.location.pathname === "/competitors"
                ? "text-blue-500"
                : "hover:text-blue-400"
            }`}
          >
            <AiOutlineBank size={25} />
          </span>
          <span
            className={`absolute top-full text-light text-sm transition-opacity duration-200 ${
              window.location.pathname === "/competitors"
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            }`}
          >
            Competitors
          </span>
        </NavLink>

        {/* Rates */}
        <NavLink
          to="/rates"
          className="group relative flex flex-col items-center p-3 transition-colors duration-300"
        >
          <span
            className={`bg-white/80 p-2 rounded-full transition-colors duration-300 ${
              window.location.pathname === "/rates"
                ? "text-blue-500"
                : "hover:text-blue-400"
            }`}
          >
            <FaArrowTrendUp size={25} />
          </span>
          <span
            className={`absolute top-full text-light text-sm transition-opacity duration-200 ${
              window.location.pathname === "/rates"
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            }`}
          >
            Rates
          </span>
        </NavLink>

        {/* Users */}
        <NavLink
          to="/users"
          className="group relative flex flex-col items-center p-3 transition-colors duration-300"
        >
          <span
            className={`bg-white/80 p-2 rounded-full transition-colors duration-300 ${
              window.location.pathname === "/users"
                ? "text-blue-500"
                : "hover:text-blue-400"
            }`}
          >
            <BiUser size={25} />
          </span>
          <span
            className={`absolute top-full text-light text-sm transition-opacity duration-200 ${
              window.location.pathname === "/users"
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            }`}
          >
            Users
          </span>
        </NavLink>

        {/* Currency */}
        <NavLink
          to="/currency"
          className="group relative flex flex-col items-center p-3 transition-colors duration-300"
        >
          <span
            className={`bg-white/80 p-2 rounded-full transition-colors duration-300 ${
              window.location.pathname === "/currency"
                ? "text-blue-500"
                : "hover:text-blue-400"
            }`}
          >
            <MdOutlineCurrencyExchange size={25} />
          </span>
          <span
            className={`absolute top-full text-light text-sm transition-opacity duration-200 ${
              window.location.pathname === "/currency"
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            }`}
          >
            Currency
          </span>
        </NavLink>
      </div>
    </div>
  );
}

export default SideBar;
