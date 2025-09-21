import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
} from "chart.js";

import NumbersComponent from "./NumbersComponent";
import BarComponent from "./BarComponent";
import LineGraphComponent from "./LineGraphComponent";
import RevenueByLocation from "./RevenueByLocation";
import TopSellingTableComponent from "./TopSellingTableComponent";
import SalesDonutComponent from "./SalesDonutComponent";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function HomePage() {
  return (
    <div className="flex flex-col w-full h-full gap-4 px-5 text-sm border-gray-200 dark:border-gray-700 border-x py-7">
      <div className="font-bold ">eCommerce</div>

      <div className="flex gap-8">
        <NumbersComponent />
        <BarComponent />
      </div>
      <div className="flex gap-8">
        <LineGraphComponent />
        <RevenueByLocation />
      </div>

      <div className="flex gap-8">
        <TopSellingTableComponent />
        <SalesDonutComponent />
      </div>
    </div>
  );
}

export default HomePage;
