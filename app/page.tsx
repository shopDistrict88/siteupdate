"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabaseClient";

const trendingPosts = [
  { id: 1, title: "Jordan 1 Chicago", price: "$420", image: "/images/jordan1.jpg" },
  { id: 2, title: "Supreme Hoodie", price: "$180", image: "/images/supreme.jpg" },
  { id: 3, title: "Yeezy Boost 350", price: "$350", image: "/images/yeezy350.jpg" },
  { id: 4, title: "Off-White Sneakers", price: "$500", image: "/images/offwhite.jpg" },
];

export default function HomePage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState(""); // optional for signup

  // Supabase login
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else {
      alert("Logged in!");
      setShowLogin(false);
      setEmail("");
      setPassword("");
    }
  };

  // Supabase sign up
  const handleSignup = async () => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else {
      alert("Check your email to confirm sign up!");
      setShowSignup(false);
      setEmail("");
      setPassword("");
      setUsername("");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">

      {/* Header / Navigation */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-red-500 hover:scale-105 transition-transform">District88</h1>
        <nav className="space-x-6 hidden md:flex">
          <Link href="/feed" className="hover:text-red-500 transition-colors">Feed</Link>
          <Link href="/profile" className="hover:text-red-500 transition-colors">Profile</Link>
          <Link href="/admin" className="hover:text-red-500 transition-colors">Admin</Link>
        </nav>
        <div className="space-x-4">
          <button
            onClick={() => setShowLogin(true)}
            className="border border-red-500 px-3 py-1 rounded hover:bg-red-500 hover:text-black transition"
          >
            Log In
          </button>
          <button
            onClick={() => setShowSignup(true)}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gray-900">
        <h2 className="text-5xl font-bold mb-4">Sneakers. Streetwear. Connect.</h2>
        <p className="text-gray-300 mb-6">Buy, sell, discover, and network with the culture.</p>
        <div className="flex gap-4">
          <Link href="/feed" className="bg-red-500 px-6 py-3 rounded-lg hover:bg-red-600 hover:scale-105 transform transition">
            Explore Feed
          </Link>
          <Link href="/profile" className="border border-red-500 px-6 py-3 rounded-lg hover:bg-red-500 hover:text-black hover:scale-105 transform transition">
            Create Profile
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-gray-800 text-center">
        <h3 className="text-3xl font-bold mb-10">Why District88?</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: "👟", title: "Connect with Sneakerheads", desc: "Meet and network with collectors and enthusiasts." },
            { icon: "💰", title: "Buy & Sell Listings", desc: "Verified marketplace for sneakers & streetwear." },
            { icon: "🧢", title: "Discover Drops", desc: "Stay up to date with the hottest streetwear releases." },
            { icon: "🌐", title: "Build Your Network", desc: "Connect, chat, and collaborate with the community." },
          ].map((f, idx) => (
            <div key={idx} className="hover:scale-105 transform transition">
              <div className="text-red-500 text-4xl mb-2">{f.icon}</div>
              <h4 className="font-bold mb-2">{f.title}</h4>
              <p className="text-gray-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Posts Section */}
      <section className="px-6 py-16 bg-gray-900">
        <h3 className="text-3xl font-bold mb-10 text-center">Trending Listings</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trendingPosts.map((post) => (
            <Link
              key={post.id}
              href="/feed"
              className="bg-gray-800 rounded-xl p-5 text-center hover:scale-105 hover:shadow-2xl transform transition-all duration-300 cursor-pointer"
            >
              <div className="h-40 mb-4 overflow-hidden rounded">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transform transition duration-300"
                />
              </div>
              <h4 className="font-bold mb-2">{post.title}</h4>
              <p className="text-red-500 font-semibold">{post.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-gray-800 text-gray-400 text-center">
        <div className="mb-4">
          <Link href="#" className="mx-2 hover:text-white">About</Link> | 
          <Link href="#" className="mx-2 hover:text-white">Terms</Link> | 
          <Link href="#" className="mx-2 hover:text-white">Privacy</Link> | 
          <Link href="#" className="mx-2 hover:text-white">Contact</Link>
        </div>
        <p>© 2025 District88. All rights reserved.</p>
      </footer>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-xl w-80 text-white relative">
            <h2 className="text-2xl font-bold mb-4">Log In</h2>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-700" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-700" />
            <button onClick={handleLogin} className="w-full bg-red-500 py-2 rounded hover:bg-red-600 mb-2">Log In</button>
            <button onClick={() => setShowLogin(false)} className="absolute top-3 right-3 text-gray-400 hover:text-white font-bold">X</button>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {showSignup && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-xl w-80 text-white relative">
            <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-700" />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-700" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full mb-3 p-2 rounded bg-gray-800 border border-gray-700" />
            <button onClick={handleSignup} className="w-full bg-red-500 py-2 rounded hover:bg-red-600 mb-2">Sign Up</button>
            <button onClick={() => setShowSignup(false)} className="absolute top-3 right-3 text-gray-400 hover:text-white font-bold">X</button>
          </div>
        </div>
      )}

    </main>
  );
}
