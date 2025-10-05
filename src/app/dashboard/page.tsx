"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-yellow-400 p-8">
      {/* Header Section */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-extrabold mb-3 tracking-wide animate-pulse">
          Dashboard Overview
        </h1>
        <p className="text-gray-300 text-lg">
          Manage your data, analyze performance, and access all your tools in one place.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          Current Time: <span className="font-semibold">{time}</span>
        </p>
      </header>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Notes */}
        <Link
          href="/notes"
          className="bg-gray-800 hover:bg-gray-700 transition-all duration-300 rounded-2xl p-6 shadow-lg hover:scale-105 block"
        >
          <h2 className="text-2xl font-semibold mb-2 text-yellow-300">📝 Notes</h2>
          <p className="text-gray-400">Write, edit, and organize your personal notes.</p>
        </Link>

        {/* Tasks */}
        <Link
          href="/tasks"
          className="bg-gray-800 hover:bg-gray-700 transition-all duration-300 rounded-2xl p-6 shadow-lg hover:scale-105 block"
        >
          <h2 className="text-2xl font-semibold mb-2 text-yellow-300">📋 Tasks</h2>
          <p className="text-gray-400">Track your daily to-dos and project goals.</p>
        </Link>

        {/* Analytics */}
        <Link
          href="/analytics"
          className="bg-gray-800 hover:bg-gray-700 transition-all duration-300 rounded-2xl p-6 shadow-lg hover:scale-105 block"
        >
          <h2 className="text-2xl font-semibold mb-2 text-yellow-300">📊 Analytics</h2>
          <p className="text-gray-400">View progress, trends, and reports visually.</p>
        </Link>
      </div>

      {/* Summary / Stats Section */}
      <section className="mt-16 bg-gray-800 rounded-2xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-yellow-300 mb-4">Today’s Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-4 bg-gray-900 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-yellow-400">12</h3>
            <p className="text-gray-400">Active Tasks</p>
          </div>
          <div className="p-4 bg-gray-900 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-yellow-400">5</h3>
            <p className="text-gray-400">New Notes</p>
          </div>
          <div className="p-4 bg-gray-900 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-yellow-400">89%</h3>
            <p className="text-gray-400">Productivity Rate</p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="text-center text-gray-500 mt-12 text-sm">
        © {new Date().getFullYear()} PowerDashboard. All rights reserved.
      </footer>
    </div>
  );
}
