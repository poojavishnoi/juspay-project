import React from "react";
import Map from "../../assets/Map.png";

function RevenueByLocation() {
  const LocationData = [
    { title: "New York", count: 72 },
    { title: "San Francisco", count: 39 },
    { title: "Sydney", count: 25 },
    { title: "Singapore", count: 61 },
  ];
  return (
    <div className="w-1/4 p-4 rounded-lg dark:bg-gray-900 dark:text-white bg-slate-50 ">
      <div className="font-bold"> Revenue by Location</div>
      <img src={Map} className="h-32 mt-4 " alt="map" />
      {LocationData?.map((data) => (
        <div>
          <div className="flex items-center justify-between my-1">
            <div>{data.title}</div>
            <div>{data.count}K</div>
          </div>

          <div className="w-full h-0.5 relative bg-slate-200 rounded">
            <div
              className="h-0.5 bg-blue-200 absolute top-0 left-0 rounded"
              style={{ width: `${data?.count}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default RevenueByLocation;
