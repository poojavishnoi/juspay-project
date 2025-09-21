import React from "react";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

function Favorite() {
  const list = [
    { key: 1, label: "Overview" },
    { key: 2, label: "Projects" },
  ];
  return (
    <div className="">
      <div className="flex gap-4">
        <div className="text-gray-400 ">Favorites</div>
        <div className="text-gray-300 dark:text-gray-600 ">Recently</div>
      </div>
      <div className="flex flex-col gap-2 my-3">
        {list?.map((item) => (
          <div className="flex items-center gap-2 ">
            <FiberManualRecordIcon
              sx={{ fontSize: 10 }}
              className="text-gray-300"
            />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorite;
