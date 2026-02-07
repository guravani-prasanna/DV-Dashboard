import { useEffect, useState } from "react";
import { filterData, groupByCategory } from "../utils/dataTransformers";

import LineChartComp from "./charts/LineChart";
import BarChartComp from "./charts/BarChart";
import PieChartComp from "./charts/PieChart";

import CategoryFilter from "./filters/CategoryFilter";
import LoadingSpinner from "./common/LoadingSpinner";

import data from "../data/mockData.json";
export default function Dashboard() {
  const [rawData, setRawData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [pieData, setPieData] = useState([]);

  // Load data (fake API delay)
  useEffect(() => {
    setTimeout(() => {
      setRawData(data);
      setLoading(false);
    }, 1500);
  }, []);

  // Apply filter
  useEffect(() => {
    const result = filterData(rawData, { category });
    setFilteredData(result);
    const grouped = groupByCategory(result);
    setPieData(grouped);
  }, [rawData, category]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Data Visualization Dashboard</h2>

      {/* Filter */}
      <CategoryFilter onChange={setCategory} />

      {filteredData.length === 0 ? (
        <p>No Data Found</p>
      ) : (
        <>
          <LineChartComp data={filteredData} />
          <BarChartComp data={filteredData} />
          <PieChartComp data={filteredData} />
        </>
      )}
    </div>
  );
}
