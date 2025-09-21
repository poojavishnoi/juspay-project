import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";

function NavDropdown({ navList, title }) {
  return (
    <div>
      <div className="text-neutral-400">{title}</div>

      {navList?.map((item) => {
        return (
          <div
            onClick={item.clickHandler}
            className={`flex items-center gap-1 py-0.5 my-2 ${
              item.active ? "dark:bg-gray-700 bg-gray-100 rounded-lg" : ""
            }`}
          >
            {item?.active ? (
              <div className="w-1 h-3 bg-black rounded-lg " />
            ) : (
              ""
            )}
            {item?.nestedChildren ? (
              <div>
                <MdKeyboardArrowRight size={20} className="text-gray-400" />
              </div>
            ) : (
              <div className="ml-3" />
            )}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4">{item.icon}</div>
              <div>{item.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default NavDropdown;
