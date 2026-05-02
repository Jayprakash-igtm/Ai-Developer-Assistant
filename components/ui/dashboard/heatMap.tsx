"use client";

import { useEffect, useState } from "react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { Tooltip } from "react-tooltip";

type HeatmapData = {
  date: string;
  count: number;
};

type DayDetails = {
  date: string;
  totalTime: number;
  idleTime: number;
  files: number;
  topLanguage: string;
};

export default function Heatmap() {
  const [data, setData] = useState<HeatmapData[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [dayDetails, setDayDetails] = useState<DayDetails | null>(null);

  useEffect(() => {
    async function fetchHeatmap() {
      try {
        const tokenRes = await fetch("/api/get-token");
        const tokenData = await tokenRes.json();

        if (!tokenRes.ok || !tokenData.token) return;

        const heatmapRes = await fetch("/api/heatmap", {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        });

        const result = await heatmapRes.json();

        if (!heatmapRes.ok || !result.heatmap) return;

        const heatmap = result.heatmap as Record<string, number>;

        const formatted: HeatmapData[] = Object.entries(heatmap).map(
          ([date, value]) => ({
            date,
            count: value,
          })
        );

        setData(formatted);
       
      } catch (err) {
        console.error("❌ Heatmap fetch error:", err);
      }
    }

    fetchHeatmap();
  }, []);

  // 🔥 Fetch day details
  async function fetchDayDetails(date: string) {
    try {
      const tokenRes = await fetch("/api/get-token");
      const tokenData = await tokenRes.json();

      if (!tokenData.token) return;

      const res = await fetch(`/api/day-details?date=${date}`, {
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
      });

      const result = await res.json();

      if (!res.ok) {
        console.error(result);
        return;
      }

      setDayDetails(result);
    } catch (err) {
      console.error("❌ Day details error:", err);
    }
  }

  return (
  <div className="bg-slate-800 p-4 rounded w-full max-w-none">
    <h2 className="mb-4 text-white">🔥 Coding Heatmap</h2>

    <div className="flex w-full">
      
      {/* 🔥 Week Labels */}
      <div className="flex flex-col justify-between text-xs text-gray-400 mr-2 mt-6">
        <span>Mon</span>
        <span>Wed</span>
        <span>Fri</span>
      </div>

      {/* 🔥 Heatmap */}
      <div className="flex-1 w-full overflow-x-auto">
        <div className="w-full">
        <CalendarHeatmap
          startDate={
            new Date(
              new Date().setFullYear(new Date().getFullYear() - 1)
            )
          }
          endDate={new Date()}
          values={data}

          classForValue={(value: HeatmapData | null) => {
            if (!value) return "color-empty";

            if (value.count > 240) return "color-github-4";
            if (value.count > 120) return "color-github-3";
            if (value.count > 60) return "color-github-2";
            if (value.count > 0) return "color-github-1";

            return "color-empty";
          }}

          tooltipDataAttrs={(value: HeatmapData | null) => {
            if (!value) {
              return {
                "data-tooltip-id": "heatmap-tooltip",
                "data-tooltip-content": "No activity",
              };
            }

            const totalMinutes = Math.round(value.count);
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;

            return {
              "data-tooltip-id": "heatmap-tooltip",
              "data-tooltip-content": `${value.date} — ${hours}h ${minutes}m`,
            };
          }}

          onClick={(value: HeatmapData | null) => {
            if (!value) return;

            setSelectedDate(value.date);
            fetchDayDetails(value.date);
          }}
        />
        </div>
      </div>
    </div>

    <Tooltip id="heatmap-tooltip" />

    {/* 🔥 MODAL */}
    {selectedDate && dayDetails && (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="bg-slate-900 text-white p-6 rounded-xl w-80">
          <h3 className="text-lg mb-3">📅 {selectedDate}</h3>

          <p>⏱ Active: {Math.floor(dayDetails.totalTime)} mins</p>
          <p>🛑 Idle: {Math.floor(dayDetails.idleTime / 60)} mins</p>
          <p>📂 Files: {dayDetails.files}</p>
          <p>💻 Top Language: {dayDetails.topLanguage}</p>

          <button
            className="mt-4 bg-red-500 px-3 py-1 rounded"
            onClick={() => {
              setSelectedDate(null);
              setDayDetails(null);
            }}
          >
            Close
          </button>
        </div>
      </div>
    )}
  </div>
);
}