export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-center">
        International Increasing Life Ministries
      </h1>

      <p className="mb-6 text-gray-600">
        Church Management System
      </p>

      <a
        href="/login"
        className="bg-black text-white px-6 py-3 rounded"
      >
        Go to Login
      </a>
    </div>
  );
}