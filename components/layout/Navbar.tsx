import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold">
          DIYANSH <span className="text-blue-600">AI</span>
        </h1>

        <div className="flex gap-6">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
         <Link
  href="/auth/login"
  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
>
  Get Started
</Link>
        </div>
      </div>
    </nav>
  );
}
