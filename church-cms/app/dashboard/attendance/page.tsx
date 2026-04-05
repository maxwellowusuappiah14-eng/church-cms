"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AttendancePage() {
  const [members, setMembers] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<{ [key: number]: string }>({});

  // FETCH MEMBERS
  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("*");
    setMembers(data || []);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // SET STATUS
  const setStatus = (id: number, status: string) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  // SAVE ATTENDANCE
  const saveAttendance = async () => {
    const records = Object.entries(attendance).map(([member_id, status]) => ({
      member_id: Number(member_id),
      status,
    }));

    await supabase.from("attendance").insert(records);

    alert("Attendance saved!");
    setAttendance({});
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Attendance</h1>

      <div className="bg-white p-5 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="p-2">Name</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b">
                <td className="p-2">{member.name}</td>

                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => setStatus(member.id, "Present")}
                    className={`px-3 py-1 rounded ${
                      attendance[member.id] === "Present"
                        ? "bg-green-600 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    Present
                  </button>

                  <button
                    onClick={() => setStatus(member.id, "Absent")}
                    className={`px-3 py-1 rounded ${
                      attendance[member.id] === "Absent"
                        ? "bg-red-600 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={saveAttendance}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Attendance
        </button>
      </div>
    </div>
  );
}