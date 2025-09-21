import { useEffect, useState } from "react";
import LeftNav from "../components/LeftNav";
import RigthCol from "../components/RightColumn";
import SearchHeader from "../components/SearchHeader";

export default function Layout({ children }) {
  const [showLeftNav, setShowLeftNav] = useState(true);
  const [showRigthSection, setShowRigthSection] = useState(true);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex w-full overflow-x-hidden">
      {/* Left Nav */}
      <div
        className={` 
          transition-all duration-500 ease-in-out
          ${showLeftNav ? "w-1/6" : "w-0"}
          overflow-hidden
        `}
      >
        <LeftNav />
      </div>

      {/* Center Section */}
      <div className="flex-1">
        <SearchHeader
          setShowLeftNav={setShowLeftNav}
          setShowRigthSection={setShowRigthSection}
          setTheme={setTheme}
        />
        {children}
      </div>

      {/* Right Section */}
      <div
        className={`
          transition-all duration-500 ease-in-out
          ${showRigthSection ? "w-1/5" : "w-0"}
          overflow-hidden
        `}
      >
        <RigthCol />
      </div>
    </div>
  );
}
