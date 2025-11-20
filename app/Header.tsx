"use client";

import { useState } from "react";
import { MenuIcon, X } from "lucide-react";
import Image from "next/image";


export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <main className="p-6 sm:p-15 ">
        <header className="flex justify-between items-center ">
            {/* logo & title */}
            
            <div className="flex items-center">
                <Image src="/logo.png" alt="logo" width={40} height={30}/>
                <h1 className="text-[#cfcfcf] text-2xl">Pioneer</h1>
            </div>

            {/* navigation links */}
                <ul className="hidden sm:flex space-x-6 text-[#747474] text-lg">
                    <li><a href="#hero">About Us</a></li>
                    <li><a href="#feature">Research</a></li>
                    <li><a href="#pricing">Open Positions</a></li>
                    <li><a href="#contact">Blogs</a></li>
                </ul>
            

            {/* cta Buttons */}
            <div className="flex gap-4 text-lg">
                <button className="text-[#cfcfcf] hidden sm:block">Log In</button>
                <button className="bg-[#2d2d2d] text-[#a0a0a0] rounded-full px-4 py-2 ">Get Started</button>
            </div>
            {/* mobile menu button  */}
            <button className="sm:hidden text-[#cfcfcf]"  onClick={() => setIsOpen(true)}>
                <MenuIcon/>
            </button>
        </header>
        {/* mobile menu  */}

              {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 flex">
          <div className="w-48 bg-[#1d1d1d] shadow-xl p-6 space-y-6 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-[#e7e6e7]"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Sidebar Links */}
            <ul className="flex flex-col text-lg text-[#909090] space-y-4 mt-12 ">
              <li><a href="#hero">About Us</a></li>
                    <li><a href="#feature">Research</a></li>
                    <li><a href="#pricing">Open Positions</a></li>
                    <li><a href="#contact">Blogs</a></li>
            <h1 className="cursor-pointer">Log In</h1>
            </ul>
          </div>

          {/* Click outside closes sidebar */}
          <div
            className="flex-1"
            onClick={() => setIsOpen(false)}
          ></div>
        </div>
      )}
    </main>
  );
}