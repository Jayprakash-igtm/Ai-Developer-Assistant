"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  dailyStats?: Record<
    string,
    {
      totalTime: number;
      idleTime: number;
      activeTime: number;
    }
  >;
};

export default function ActivityChart({ dailyStats }: Props) {
  if (!dailyStats) return <p className="text-gray-400">No data</p>;

  const today = new Date();

  // 🔥 Generate last 7 days (always includes today)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - (6 - i));

    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;

    const label = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;

    return { key, label };
  });

  // 🔥 Merge DB data with generated dates
  const chartData = last7Days.map((d) => {
    const dayData = dailyStats[d.key];

    return {
      day: d.label,
      hours: Number(((dayData?.activeTime || 0) / 60).toFixed(2)),
    };
  });

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <BarChart data={chartData}>
          <XAxis dataKey="day" stroke="#94a3b8" />

          <YAxis
            stroke="#94a3b8"
            tickFormatter={(value) => `${value}h`}
            allowDecimals={false}
          />

          <Tooltip
            formatter={(value) => [`${value} hrs`, "Active"]}
          />

          <Bar
            dataKey="hours"
            fill="#3b82f6"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}