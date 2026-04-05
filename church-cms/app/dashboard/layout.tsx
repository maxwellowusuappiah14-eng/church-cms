import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-gray-100 min-h-screen">
<div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
  <p className="text-gray-500 text-sm">Total Members</p>
  <h2 className="text-3xl font-bold text-blue-600">
  </h2>
</div>
  {/* TOP NAVBAR */}
  <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
    <h1 className="text-lg font-semibold text-gray-700">
      Dashboard
    </h1>

    <div className="flex items-center gap-4">
<div className="flex items-center gap-3">
  <div className="w-8 h-8 bg-blue-500 text-white flex items-center justify-center rounded-full">
    A
  </div>
  <span className="text-gray-600">Admin</span>
</div>
<button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm 
transition transform hover:scale-105">
            Logout
      </button>
    </div>
  </div>

  {/* PAGE CONTENT */}
  <div className="p-6">
    {children}
  </div>

</main>
    </div>
  );
}