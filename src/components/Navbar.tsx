"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Profile } from "@/lib/profiles";
import { clearActiveProfile } from "@/lib/profiles";
import { content } from "@/config/content";

const NAV_LINKS = content.rows.map((r) => r.title);

type Props = {
  profile: Profile;
};

export default function Navbar({ profile }: Props) {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function switchProfile() {
    setDropdownOpen(false);
    clearActiveProfile();
    router.push("/profiles");
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 sm:px-12 h-16 transition-colors duration-300 ${
        scrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      {/* Left: logo + nav links */}
      <div className="flex items-center gap-8">
        <img src="/logo.png" alt="Rajflix" className="h-14 w-auto object-contain" />
        <nav className="hidden md:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => document.getElementById(link)?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              {link}
            </button>
          ))}
        </nav>
      </div>

      {/* Right: search, bell, profile */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <button className="text-white hover:text-neutral-300 transition-colors cursor-pointer" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </button>

        {/* Bell */}
        <button className="text-white hover:text-neutral-300 transition-colors cursor-pointer" aria-label="Notifications">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
          </svg>
        </button>

        {/* Profile dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setDropdownOpen((v) => !v)}
            className="flex items-center gap-2 cursor-pointer group"
            aria-label="Profile menu"
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-9 w-9 rounded object-cover ring-2 ring-transparent group-hover:ring-white transition-all duration-200"
            />
            <span className="hidden sm:block text-sm text-neutral-300 group-hover:text-white transition-colors max-w-[100px] truncate">
              {profile.name}
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`w-3 h-3 text-white transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
            >
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-[#141414] border border-neutral-700 rounded shadow-xl py-1 z-50">
              {/* Profile header */}
              <div className="flex flex-col items-center gap-2 px-4 py-4 border-b border-neutral-700">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="h-16 w-16 rounded object-cover ring-2 ring-neutral-600"
                />
                <span className="text-sm text-white font-semibold truncate max-w-full">
                  {profile.name}
                </span>
              </div>

              <button
                onClick={() => { setDropdownOpen(false); router.push("/profiles"); }}
                className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
              >
                Manage Profiles
              </button>
              <button
                onClick={switchProfile}
                className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
              >
                Switch Profile
              </button>
              <div className="border-t border-neutral-700 mt-1 pt-1">
                <button
                  onClick={switchProfile}
                  className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
