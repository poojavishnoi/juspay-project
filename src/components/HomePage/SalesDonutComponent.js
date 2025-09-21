import React from "react";
import { Doughnut } from "react-chartjs-2";

function SalesDonutComponent() {
  const pieData = {
    labels: ["Section A", "Section B", "Section C", "Section D"],
    datasets: [
      {
        label: "Donut Chart",
        data: [20, 10, 40, 30],
        backgroundColor: [
          "rgba(0,0,0,0.7)", // black
          "rgba(34,197,94,0.7)", // green
          "rgba(139,92,246,0.7)", // purple
          "rgba(59,130,246,0.7)", // blue
        ],

        borderColor: "#fff", // gap color
        borderWidth: 2, // space between slices
        borderRadius: 10, // round only outer edge
        borderAlign: "inner", // ensures rounding only on outer side
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    cutout: "70%", // 🔹 makes it a donut

    plugins: {
      legend: { display: false }, // hide legend
      tooltip: { enabled: false }, // hide tooltip
    },
  };

  const donutData = [
    { title: "Direct", amount: "$300.56" },
    { title: "Affilliate", amount: "$130.16" },
    { title: "Sponsored", amount: "$154.56" },
    { title: "E-mail", amount: "$48.56" },
  ];
  return (
    <div className="w-1/4 p-6 rounded-lg dark:bg-gray-900 dark:text-white bg-slate-50 ">
      <div className="font-bold">Total sales</div>
      <div className="p-4">
        <Doughnut data={pieData} options={pieOptions} />
      </div>
      <div>
        {donutData?.map((data) => {
          return (
            <div className="flex items-center justify-between mb-2">
              <div> {data.title}</div>
              <div>{data.amount}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SalesDonutComponent;
