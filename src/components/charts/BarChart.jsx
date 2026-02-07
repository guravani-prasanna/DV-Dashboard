import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function BarChartComp({ data }) {
  return (
    <div style={{ width: "100%", height: 300, marginBottom: 30 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar dataKey="value" fill="#4caf50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
