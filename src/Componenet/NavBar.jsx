import React, { useState } from "react";
import { BookOpenCheck, Menu, X } from "lucide-react";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#F8F6F2] shadow-md">
      <nav className="max-w-7xl mx-auto h-20 flex justify-between items-center px-6">
        <div className="flex items-center gap-3">
          <BookOpenCheck size={40} color="#b31e1e" />
          <h1 className="text-2xl font-bold text-gray-900">WebNest</h1>
        </div>
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li> <a href="#" className="hover:text-[#B49B8A] transition duration-300">Home</a></li>
          <li><a href="#" className="hover:text-[#B49B8A] transition duration-300">About</a></li>
          <li><a href="#" className="hover:text-[#B49B8A] transition duration-300"> Services</a></li>
          <li><a href="#" className="hover:text-[#B49B8A] transition duration-300">Contact  </a></li>

          <button className="bg-[#B49B8A] hover:bg-[#9F8676] text-white px-5 py-2 rounded-lg transition">
            Conta</button>
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)}> {open ? <X size={30} /> : <Menu size={30} />} </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#F8F6F2] shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6 text-gray-700 font-medium">
            <li><a href="#" onClick={() => setOpen(false)}>Home</a></li>
            <li><a href="#" onClick={() => setOpen(false)}>About</a></li>
            <li><a href="#" onClick={() => setOpen(false)}> Services</a></li>
              <li> <a href="#" onClick={() => setOpen(false)}> Contact </a> </li>
            <button className="bg-[#B49B8A] hover:bg-[#9F8676] text-white px-5 py-2 rounded-lg">Contact</button>
          </ul>
        </div>
      )}
    </header>
  );
}