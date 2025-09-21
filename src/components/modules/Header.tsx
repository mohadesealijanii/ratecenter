import { NavLink } from "react-router-dom";
import { AiOutlineBank } from "react-icons/ai";
import { FaArrowTrendUp } from "react-icons/fa6";
import Hamburger from "hamburger-react";

function Header() {
  return (
    <header className="px-12 text-2xl bg-white shadow h-12 text-light">
      <div className="flex justify-around items-center h-full">
        {/* Left */}
        <div className="flex justify-between items-start flex-1 text-sm gap-3 text-light">
         
          <div className="flex md:hidden">
            <Hamburger size={25} />
          </div>
        </div>

        {/* Center */}
        <div className="flex justify-center flex-1">
          <h2 className="text-center text-nowrap">RATE CENTER</h2>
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
