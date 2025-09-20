import { NavLink } from "react-router-dom";
import { AiOutlineBank } from "react-icons/ai";
import { FaArrowTrendUp } from "react-icons/fa6";

function Header() {
  return (
    <header className="px-12 text-2xl bg-white shadow h-12 text-light">
      <div className="flex justify-around items-center h-full">
        {/* Left */}
        <div className="flex items-start flex-1 text-sm gap-3 text-light">
          <NavLink
            className={({ isActive }) => `${
              isActive
                ? "font-bold text-light"
                : "text-gray-700 hover:text-blue-400 transition-colors duration-300"
            }
            `}
            to={"/competitors"}
          >
            <span className="flex p-2">
              <span className="mr-2">
                <AiOutlineBank size={20} />
              </span>
              Competitors
            </span>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "font-bold text-light"
                : "text-gray-700 hover:text-blue-400 transition-colors duration-300"
            }
            to={"/rates"}
          >
            <span className="flex p-2">
              <span className="mr-2">
                <FaArrowTrendUp size={20} />
              </span>
              <span>Rates</span>
            </span>
          </NavLink>
        </div>

        {/* Center */}
        <div className="flex justify-center flex-1">
          <h2 className="text-center">RATE CENTER</h2>
        </div>

        {/* Right */}
        <button className="flex justify-end flex-1">
          {/* {light ? <IoSunnyOutline /> : <FaRegMoon />} */}
        </button>
      </div>
    </header>
  );
}

export default Header;
