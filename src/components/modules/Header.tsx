// import { useState } from "react";
// import { FaRegMoon } from "react-icons/fa";
// import { IoSunnyOutline } from "react-icons/io5";

function Header() {
  // const [light, setLight] = useState(false);
  return (
    <header className="p-2 text-2xl bg-white shadow h-12 text-light">
      <div className="flex justify-around">
        <div></div>
        <h2 className="">RATE CENTER</h2>
        <button className="">
          {/* {light ? <IoSunnyOutline /> : <FaRegMoon />} */}
        </button>
      </div>
    </header>
  );
}

export default Header;
