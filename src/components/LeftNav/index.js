import React from "react";
import Favorite from "./Favorite";

import NavDropdown from "./NavDropdown";
import { LuSquareUser } from "react-icons/lu";
import { MdOutlineSwitchAccount } from "react-icons/md";
import { IoMdFolderOpen, IoMdPeople } from "react-icons/io";
import { PiChartPieSlice, PiNotebook, PiShoppingBagOpen } from "react-icons/pi";
import { IoChatbubblesOutline } from "react-icons/io5";
import { GoBook } from "react-icons/go";

function LeftNav() {
  const pagesList = [
    {
      icon: <LuSquareUser size={18} />,
      label: "User Profile",
      nestedChildren: true,
    },
    {
      icon: <MdOutlineSwitchAccount size={18} />,
      label: "Account",
      nestedChildren: true,
    },
    {
      icon: <IoMdPeople size={18} />,
      label: "Corporate",
      nestedChildren: true,
    },
    {
      icon: <PiNotebook size={18} />,
      label: "Blog",
      nestedChildren: true,
    },
    {
      icon: <IoChatbubblesOutline size={18} />,
      label: "Social",
      nestedChildren: true,
    },
  ];

  const dashBoardList = [
    {
      icon: <PiChartPieSlice size={18} />,
      label: "Default",
      nestedChildren: false,
      active: true,
    },
    {
      icon: <PiShoppingBagOpen size={18} />,
      label: "Ecommerce",
      nestedChildren: true,
    },
    {
      icon: <IoMdFolderOpen size={18} />,
      label: "Projects",
      nestedChildren: true,
    },
    {
      icon: <GoBook size={18} />,
      label: "Online Courses",
      nestedChildren: true,
    },
  ];
  return (
    <div className="flex flex-col h-full gap-6 p-5 text-sm dark:bg-black dark:text-white">
      {/* User profile */}
      <div className="flex items-center gap-3">
        <img
          className="w-8 h-8 rounded-full"
          alt="profile-img"
          src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1180&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
        <h1>ByeWind</h1>
      </div>

      <Favorite />
      <NavDropdown navList={dashBoardList} title="Dashboards" />
      <NavDropdown navList={pagesList} title="Pages" />
    </div>
  );
}

export default LeftNav;
