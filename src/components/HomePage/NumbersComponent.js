import React from "react";
import { PiTrendDownFill, PiTrendUpFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

function NumbersComponent() {
  const navigate = useNavigate();
  const increaseDecreaseAnalyticsData = [
    {
      title: "Customers",
      count: "3781",
      percent: 11.01,
      increase: true,
      decrease: false,
      classes: "bg-blue-100",
    },
    {
      title: "Orders",
      count: "1219",
      percent: 0.03,
      increase: false,
      decrease: true,
      classes: "bg-gray-50 dark:bg-gray-800 dark:text-white",
    },
    {
      title: "Revenue",
      count: "$ 697",
      percent: 15.03,
      increase: true,
      decrease: false,
      classes: "bg-gray-50 dark:bg-gray-800 dark:text-white",
    },
    {
      title: "Growth",
      count: "30.1%",
      percent: 6.08,
      increase: true,
      decrease: false,
      classes: "bg-slate-200",
    },
  ];
  return (
    <div className="flex flex-wrap w-1/2 gap-6 ">
      {increaseDecreaseAnalyticsData?.map((data, index) => {
        return (
          <div
            key={index}
            onClick={() => {
              navigate("/orderList");
            }}
            className={`${data?.classes} cursor-pointer grow w-5/12 p-5 rounded-xl flex flex-col gap-2`}
          >
            <div className="font-bold">{data?.title}</div>
            <div className="flex items-center justify-between">
              <div className="text-xl font-bold">{data?.count}</div>
              <div className="flex items-center text-xs">
                {data?.increase ? "+" : "-"}
                {data?.percent}%
                {data?.increase ? (
                  <PiTrendUpFill className="ml-1" size={12} />
                ) : (
                  <PiTrendDownFill className="ml-1" size={12} />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default NumbersComponent;
