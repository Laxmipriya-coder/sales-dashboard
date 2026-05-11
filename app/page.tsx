import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-5">
        Welcome to Sales Dashboard
      </h1>

      <Link
        href="/dashboard"
        className="bg-blue-500 text-white px-5 py-3 rounded-lg"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}