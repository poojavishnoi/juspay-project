import React from "react";
import { Line } from "react-chartjs-2";

function LineGraphComponent() {
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  const lineChartData = {
    labels,
    datasets: [
      {
        label: "Blue Trend",
        data: [10, 18, 15, 8, 12, 18], // 🔵 one up, one down (smooth wave)
        borderColor: "rgba(153, 189, 207, 0.9)",
        backgroundColor: "rgba(54, 162, 235, 0.3)",
        fill: false,
        tension: 0.4, // curve factor (0 = straight, 1 = very curvy)
        cubicInterpolationMode: "monotone", // 🔥 smooth natural curve
        borderWidth: 2,
        pointBackgroundColor: "rgba(54, 162, 235, 1)",
        pointRadius: 0, // 🔥 remove visible dots
        pointHoverRadius: 0, // 🔥 remove hover dots
      },
      {
        label: "Black Trend",
        data: [15, 12, 18, 14, 15, 15], // ⚫ smoother, ends neutral

        borderColor: "black",
        backgroundColor: "black",
        fill: false,
        tension: 0.4,
        cubicInterpolationMode: "monotone", // 🔥 smooth natural curve
        borderWidth: 2,
        pointBackgroundColor: "black",
        pointRadius: 0, // 🔥 remove visible dots
        pointHoverRadius: 0, // 🔥 remove hover dots
        segment: {
          borderDash: (ctx) => (ctx.p0DataIndex >= 3 ? [6, 6] : undefined), // dotted after 3rd point
        },
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false, // 👈 allow custom sizing

    plugins: {
      legend: {
        display: false, // hide legend
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.raw}M`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false, // no vertical grid lines
          drawBorder: false, // no bottom border line
        },
      },
      y: {
        min: 0,
        max: 30,
        ticks: {
          stepSize: 10,
          callback: function (value) {
            return value + "M";
          },
        },
        grid: {
          color: "rgba(0,0,0,0.05)", // light horizontal lines
          drawBorder: false, // 🔥 removes vertical axis line
        },
      },
    },
  };
  return (
    <div className="w-3/4 p-6 rounded-lg dark:bg-gray-900 dark:text-white bg-slate-50 ">
      <div className="flex gap-10 text-xs">
        <div className="font-bold">Revenue</div>
        <div className="flex items-center gap-2">
          <div className="bg-[rgba(153,189,207,0.9)] rounded-full h-1.5 w-1.5" />
          Current Week <span className="font-bold"> $58,211</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-black dark:bg-white rounded-full h-1.5 w-1.5" />
          Previous Week <span className="font-bold"> $68,768</span>
        </div>
      </div>
      <div className="p-4 h-60">
        <Line data={lineChartData} options={lineOptions} />
      </div>
    </div>
  );
}

export default LineGraphComponent;
