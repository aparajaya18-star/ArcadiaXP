"use client";
import { useState } from "react";
import Link from "next/link";

export default function NavMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {open && (
        <nav className="nav-overlay">
          <ul>
            <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
            <li><Link href="/games" onClick={() => setOpen(false)}>Games</Link></li>
            <li><Link href="/profile" onClick={() => setOpen(false)}>Profile</Link></li>
            <li><Link href="/about" onClick={() => setOpen(false)}>About</Link></li>
          </ul>
        </nav>
      )}
    </>
  );
}