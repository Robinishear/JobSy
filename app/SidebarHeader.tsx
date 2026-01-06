/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    UserCircle,    
    Users,       
    History,       
    Files,        
    Globe,        
    Hammer,
    BadgeDollarSign,
    Menu,
    X,
    Settings2,
    LogOut 
} from 'lucide-react';
import { cn } from "@/lib/utils";

const Sidebar = () => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isOpen, setIsOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false); // Used to prevent Hydration Mismatch
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setIsMounted(true); // Confirms component has mounted on the client
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Close sidebar automatically on mobile when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    /**
     * Handles user logout by clearing both LocalStorage 
     * and Cookies to satisfy Middleware protection.
     */
    const handleLogout = () => {
        // 1. Clear LocalStorage for client-side state
        localStorage.removeItem("isAdminAuthenticated"); 
        
        // 2. Clear Cookie by setting expiry to a past date (Required for Middleware)
        document.cookie = "isAdminAuthenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
        
        // 3. Redirect to login page
        router.push("/login"); 
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-GB', {
            weekday: 'long', day: '2-digit', month: 'short', year: 'numeric'
        });
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
        }).toLowerCase();
    };

    return (
      <>
        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden fixed top-4 left-4 z-[100] p-4 bg-purple-600 text-white rounded-md shadow-lg"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Overlay Backdrop */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-[80] lg:hidden backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}

        <aside
          className={cn(
            "fixed lg:static inset-y-0 left-0 z-[90] w-72 h-screen bg-[#0f111a] border-r border-gray-800 p-4 flex flex-col transition-transform duration-300",
            isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          )}
        >
          {/* Sidebar Header & Digital Clock */}
          <div className="flex flex-col items-center gap-1 my-4">
            <div className="w-full px-4 py-3 border-2 border-purple-600 rounded-xl text-center bg-[#161922] mb-4 shadow-[0_0_15px_rgba(147,51,234,0.1)]">
              <Link href="/">
                <h1 className="text-3xl font-black tracking-tighter">
                  <span className="text-purple-500">AJM Overseas</span>
                </h1>
              </Link>
            </div>

            {/* Render Time/Date only after mounting to avoid hydration mismatch error */}
            {isMounted ? (
              <>
                <p className="text-gray-300 font-medium text-sm">
                  {formatDate(currentTime)}
                </p>
                <p className="text-[#e91e63] text-xl font-bold tracking-widest mt-1 uppercase">
                  {formatTime(currentTime)}
                </p>
              </>
            ) : (
              <div className="h-[60px]" /> // Placeholder to prevent layout shift
            )}
          </div>

          <hr className="border-gray-800 my-2" />

          {/* Main Navigation Area */}
          <div className="flex flex-col gap-6 mt-2 overflow-y-auto flex-1 pr-1 custom-scrollbar">
            {/* SYSTEM Section */}
            {/* <section>
              <Label icon={<Settings2 size={14} />} text="System" />
              <NavItem
                href="/"
                icon={<LayoutDashboard size={22} />}
                label="Overview"
                active={pathname === "/"}
              />
            </section> */}

            {/* MANAGE Section */}
            <section>
              <Label icon={<Hammer size={14} />} text="Manage" />
              <div className="space-y-1">
                <NavItem
                  href="/addPassenger"
                  icon={<UserCircle size={22} />}
                  label="Add Passenger"
                  active={pathname === "/addPassenger"}
                />
                <NavItem
                  href="/PassengersDetails"
                  icon={<Users size={22} />}
                  label="PassengersDetails"
                  active={pathname === "/PassengersDetails"}
                />
                <NavItem
                  href="/AllDocuments"
                  icon={<History size={22} />}
                  label="All Documents"
                  active={pathname === "/AllDocuments"}
                />
              </div>
            </section>

            {/* TRANSACTIONS Section */}
            <section>
              <Label icon={<BadgeDollarSign size={14} />} text="Transactions" />
              <div className="space-y-1">
                <NavItem
                  href="/AllWebsites"
                  icon={<Globe size={22} />}
                  label="All Website"
                  active={pathname === "/AllWebsites"}
                />
                <NavItem
                  href="/ALLTransaction"
                  icon={<Files size={22} />}
                  label="ALLTransaction"
                  active={pathname === "/ALLTransaction"}
                />
              </div>
            </section>
          </div>

          {/* --- LOGOUT SECTION (Pinned to Bottom) --- */}
          <div className="pt-4 mt-auto border-t border-gray-800">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 p-3 rounded-xl w-full text-red-500 hover:bg-red-500/10 transition-all duration-300 group"
            >
              <span className="transition-transform group-hover:scale-110">
                <LogOut size={22} />
              </span>
              <span className="text-sm font-bold tracking-wide">
                Logout Account
              </span>
            </button>
          </div>
        </aside>
      </>
    );
};

/**
 * Section Label Component for categorization
 */
const Label = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex items-center gap-2 px-2 mb-3 text-gray-500 uppercase text-[10px] font-bold tracking-[0.2em]">
        {icon}
        <span>{text}</span>
    </div>
);

/**
 * Navigation Item Component for Sidebar links
 */
const NavItem = ({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) => (
    <Link href={href}>
        <div className={cn(
            "flex items-center gap-3 p-3 rounded-xl transition-all duration-300 group cursor-pointer mb-1",
            active
                ? "bg-purple-600 text-white shadow-lg shadow-purple-900/40"
                : "text-gray-400 hover:bg-gray-800/40 hover:text-white"
        )}>
            <span className={cn(
                "transition-transform",
                !active && "group-hover:scale-110 group-hover:text-purple-400"
            )}>
                {icon}
            </span>
            <span className="text-sm font-medium tracking-wide">{label}</span>
        </div>
    </Link>
);

export default Sidebar;