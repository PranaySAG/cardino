"use client"

import React from "react";
import { useState } from "react";
import Link from "next/link";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Shop"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto relative">
        <div
          className="
            flex items-center justify-between
            rounded-2xl px-6 py-3
            backdrop-blur-xl bg-white/10
            border border-white/20
            shadow-[0_8px_30px_rgba(0,0,0,0.12)]
          "
        >
          <span className="text-white font-semibold text-lg tracking-wide">
            Cardino
          </span>

          <div className="hidden md:flex items-center gap-10">
            {links.map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="
                  relative text-sm font-medium text-white/80
                  transition-all duration-300
                  hover:text-white
                  after:w-0 after:bg-white
                  after:transition-all after:duration-300
                  hover:after:w-full
                "
              >
                {item}
              </Link>
            ))}
          </div>
          <button
            className="
              hidden md:block
              px-5 py-2 rounded-xl
              bg-white/20 text-white text-sm font-medium
              border border-white/30
              backdrop-blur-md
              transition-all duration-300
              hover:bg-white/30 hover:shadow-lg hover:-translate-y-0.5
            "
          >
            Get Started
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white/80 hover:text-white transition"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
        <div
          className={`
            md:hidden absolute left-0 right-0 mt-3
            rounded-2xl
            backdrop-blur-xl bg-white/10
            border border-white/20
            shadow-[0_8px_30px_rgba(0,0,0,0.12)]
            transition-all duration-300 overflow-hidden
            ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="flex flex-col px-6 py-4 space-y-4">
            {links.map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white transition text-sm font-medium"
              >
                {item}
              </a>
            ))}

            <button
              className="
                mt-2 px-4 py-2 rounded-xl
                bg-white/20 text-white text-sm font-medium
                border border-white/30
                transition hover:bg-white/30
              "
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
