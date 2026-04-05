"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function HistoryPage() {
  const [records, setRecords] = useState<any[]>([]);

  const fetchHistory = async () => {
    const { data } = await supabase
      .from("attendance")
      .select(`
        id,
        status,
        created_at,
        members ( name )
      `)
      .order("created_at", { ascending: false });

    setRecords(data || []);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Attendance History</h1>

      <div className="bg-white p-5 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="p-2">Member</th>
              <th className="p-2">Status</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b">
                <td className="p-2">{record.members?.name}</td>

                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      record.status === "Present"
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {record.status}
                  </span>
                </td>

                <td className="p-2">
                  {new Date(record.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}