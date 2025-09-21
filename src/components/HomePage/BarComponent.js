import React from "react";
import { Bar } from "react-chartjs-2";

function BarComponent() {
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const actuals = [20, 15, 20, 18, 22, 19];
  const projections = actuals.map((val) => val * 0.2);

  const data = {
    labels,
    datasets: [
      {
        data: actuals,
        backgroundColor: "rgba(153, 189, 207, 0.9)", // 🔵 light steel/grey blue
        stack: "Stack 0",
        barPercentage: 0.5, // narrower bar
      },
      {
        data: projections,
        backgroundColor: "rgba(173, 216, 230, 0.8)", // 🔵 lighter shade (light blue)
        stack: "Stack 0",
        barPercentage: 0.5, // narrower bar
        borderRadius: 5, // 🔥 rounded corners
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // hide top labels + color box
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.raw}M`; // just value
          },
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false, // 🔥 removes vertical grid lines / background
          drawBorder: false,
        },
      },
      y: {
        stacked: true,
        grid: {
          drawBorder: false,
          color: "rgba(0,0,0,0.05)", // or set completely transparent if you want no horizontal lines
        },
        ticks: {
          callback: function (value) {
            return value + "M";
          },
          stepSize: 10,
        },
        min: 0,
        max: 30,
      },
    },
  };
  return (
    <div className="w-1/2 p-6 rounded-lg dark:bg-gray-900 dark:text-white bg-slate-50">
      <div className="text-sm font-bold">Projections vs Actuals</div>
      <div className="py-4">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default BarComponent;
