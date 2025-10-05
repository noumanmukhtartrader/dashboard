import Link from "next/link";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-800 h-screen p-6 space-y-4">
      <h2 className="text-2xl font-semibold text-yellow-400">Menu</h2>
      <nav className="flex flex-col space-y-3">
        <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
        <Link href="/tasks" className="hover:text-white">Tasks</Link>
        <Link href="/notes" className="hover:text-white">Notes</Link>
        <Link href="/weather" className="hover:text-white">Weather</Link>
        <Link href="/contact" className="hover:text-white">Contact</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
