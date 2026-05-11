"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { salesData } from "@/app/data/sales";

export default function SalesChart() {
  return (
    <div className="w-full h-[400px] mt-10">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={salesData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="sales2022" fill="#8884d8" />
          <Bar dataKey="sales2023" fill="#82ca9d" />
          <Bar dataKey="sales2024" fill="#ffc658" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}