"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [members, setMembers] = useState<any[]>([]);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("*");
    if (data) setMembers(data);
  };

  // 📊 Example chart data
  const chartData = {
    labels: ["Men", "Women"],
    datasets: [
      {
        label: "Members",
        data: [
          members.filter((m) => m.gender === "Male").length,
          members.filter((m) => m.gender === "Female").length,
        ],
        backgroundColor: ["#3b82f6", "#ec4899"],
      },
    ],
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-gray-500">Total Members</h2>
          <p className="text-2xl font-bold">{members.length}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 shadow rounded h-[300px]">
          <h2 className="mb-2 font-semibold">Gender Distribution</h2>
          <Pie data={chartData} />
        </div>

        <div className="bg-white p-4 shadow rounded h-[300px]">
          <h2 className="mb-2 font-semibold">Members Overview</h2>
          <Bar data={chartData} />
        </div>
      </div>
    </div>
  );
}