declare module "react-calendar-heatmap" {
  import * as React from "react";

  interface HeatmapValue {
    date: string;
    count: number;
  }

  interface Props {
    startDate: Date;
    endDate: Date;
    values: HeatmapValue[];

    classForValue?: (value: HeatmapValue | null) => string;

    // ✅ ADD THIS (your missing piece)
    tooltipDataAttrs?: (
      value: HeatmapValue | null
    ) => { [key: string]: string };

    // (optional but useful later)
    onClick?: (value: HeatmapValue | null) => void;
  }

  const CalendarHeatmap: React.FC<Props>;

  export default CalendarHeatmap;
}