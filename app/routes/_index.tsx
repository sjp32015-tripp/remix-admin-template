import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";

export const meta: MetaFunction = () => {
  return [
    { title: "Ground Game Guidance - Join The Movement" },
    { name: "description", content: "Transform your healing journey with trauma-informed guidance in a supportive community." },
  ];
};

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 py-4 md:px-12 md:py-6 bg-white shadow-sm">
        <div className="text-2xl font-bold text-gray-900">GGG</div>
        <div className="flex gap-4">
          <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium">
            Sign In
          </Link>
          <Link to="/signup" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center items-center px-6 md:px-12 py-20 md:py-32 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-3xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Ground Game Guidance
          </h1>
          <p className="text-2xl md:text-3xl text-blue-600 font-semibold mb-8">
            Join The Movement
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Transform your healing journey through trauma-informed guidance and a supportive community of like-minded individuals ready to grow together.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/pricing" className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-lg transition">
              View Membership Tiers
            </Link>
            <Link to="/signup" className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-semibold text-lg transition">
              Learn More
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Ground Game Guidance</h3>
              <p className="text-gray-400">Transforming lives through trauma-informed community support.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><Link to="/about" className="hover:text-white transition">About</Link></li>
                <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Ground Game Guidance. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
