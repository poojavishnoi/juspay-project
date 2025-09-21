import React, { useState } from "react";
import { SlNotebook } from "react-icons/sl";
import { FaRegStar } from "react-icons/fa";
import { GoSun } from "react-icons/go";
import { CiSearch } from "react-icons/ci";
import { LuBell, LuCommand } from "react-icons/lu";
import { MdDarkMode } from "react-icons/md";

import { RxCounterClockwiseClock } from "react-icons/rx";

function SearchHeader({ setShowLeftNav, setShowRigthSection, setTheme }) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    setTheme(!isDark ? "dark" : "light");
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 text-sm border-b border-gray-200 dark:border-gray-700 dark:text-white dark:bg-black border-x">
      <div className="flex items-center gap-4">
        <SlNotebook
          size={18}
          className="cursor-pointer"
          onClick={() => {
            setShowLeftNav((prev) => !prev);
          }}
        />
        <FaRegStar size={18} />
        <div className="flex items-center">
          <div className="mr-2 text-neutral-400">Dashboards /</div>{" "}
          <div>Default</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex justify-between p-2 bg-gray-100 dark:bg-gray-900 min-w-40 rounded-xl ">
          <div className="flex items-center">
            <CiSearch size={18} className="text-gray-400" />
            <input className="bg-transparent " placeholder="Search" />
          </div>

          <div className="flex items-center text-gray-400">
            <LuCommand size={16} />/
          </div>
        </div>

        <button onClick={toggleTheme} className="p-2 dark:text-white">
          {isDark ? <GoSun size={18} /> : <MdDarkMode size={20} />}
        </button>

        <RxCounterClockwiseClock size={18} className="cursor-pointer" />
        <LuBell
          size={18}
          onClick={() => setShowRigthSection((prev) => !prev)}
          className="cursor-pointer"
        />
        <SlNotebook
          size={18}
          className="cursor-pointer"
          onClick={() => setShowRigthSection((prev) => !prev)}
        />
      </div>
    </div>
  );
}

export default SearchHeader;
