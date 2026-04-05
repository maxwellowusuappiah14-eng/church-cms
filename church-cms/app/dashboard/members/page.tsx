"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // FETCH MEMBERS
  const fetchMembers = async () => {
    const { data } = await supabase.from("members").select("*");
    setMembers(data || []);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // ADD MEMBER
  const addMember = async () => {
    if (!name) return;

    await supabase.from("members").insert([{ name, phone }]);

    setName("");
    setPhone("");
    fetchMembers();
  };

  // DELETE MEMBER
  const deleteMember = async (id: number) => {
    await supabase.from("members").delete().eq("id", id);
    fetchMembers();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Members</h1>

      {/* ADD MEMBER FORM */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h2 className="text-lg font-semibold mb-4">Add Member</h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            className="border p-2 rounded w-full"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button
            onClick={addMember}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* MEMBERS TABLE */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">All Members</h2>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b">
                <td className="p-2">{member.name}</td>
                <td className="p-2">{member.phone}</td>
                <td className="p-2">
                  <button
                    onClick={() => deleteMember(member.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}