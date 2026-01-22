import './globals.css';
import Link from 'next/link';
import LogoutButton from "../components/LogoutButton";
export const metadata = {
  title: 'Animal Management App',
  description: 'Manage animals with Supabase + Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800 min-h-screen">
        {/* Navbar */}
        <nav className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="font-bold text-lg">AnimalApp</h1>
          <div className="space-x-4">
            <Link href="/login" className="hover:underline">Login</Link>
            <Link href="/register" className="hover:underline">Register</Link>
            <LogoutButton></LogoutButton>
          </div>
        </nav>

        {/* Main content */}
        <main className="p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
