"use client";

import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

const data = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 300 },
  { name: "Mar", value: 500 },
  { name: "Apr", value: 200 },
  { name: "May", value: 450 },
  { name: "Jun", value: 110 },
  { name: "Jul", value: 350 },
  { name: "Aug", value: 260 },
  { name: "Sep", value: 170 },
  { name: "Oct", value: 480 },
  { name: "Nov", value: 260 },
];

export default function MyBarChart() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();
    const resizeObserver = new ResizeObserver(updateDimensions);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  const getColor = (value: number) => {
    if (theme === "dark") {
      if (value > 400) return "#C0C1FF"; // dark high
      if (value > 250) return "#C0C1DD"; // dark mid
      return "#C7D2FE"; // dark low
    } else {
      if (value > 400) return "#4338CA"; // light high
      if (value > 250) return "#6366F1"; // light mid
      return "#A5B4FC"; // light low
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full dark:bg-[#060E20]/30 bg-[#FFFFFF] rounded"
      style={{ height: "256px", overflow: "hidden" }}
    >
      {dimensions.width > 0 && dimensions.height > 0 && (
        <ResponsiveContainer width={dimensions.width} height={dimensions.height}>
          <BarChart data={data}>
            <Tooltip />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={index} fill={getColor(entry.value)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}