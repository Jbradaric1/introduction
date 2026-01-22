import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to AnimalApp</h1>
        <p className="text-gray-700 mb-6">
          Manage and explore animals easily. Log in to view your dashboard or register as a new user.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/login"
            className="px-6 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
          >
            Register
          </Link>
        </div>
      </div>

      <div className="mt-10 text-center max-w-xl">
        <p className="text-gray-600 text-sm sm:text-base">
          AnimalApp is a simple platform to manage animals with Supabase + Next.js. Admins can add, edit and delete animals, while users can view them in a clean and responsive interface.
        </p>
      </div>
    </div>
  );
}
