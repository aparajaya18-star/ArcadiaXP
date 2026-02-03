"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HouseIcon,
  GameControllerIcon,
  UserIcon,
  InfoIcon
} from "@phosphor-icons/react";

export default function NavMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="nav-container">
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
        <nav className="nav-dropdown">
          <Link href="/" onClick={() => setOpen(false)}>
            <HouseIcon size={24} weight="bold" />
            
          </Link>

          <Link href="/games" onClick={() => setOpen(false)}>
            <GameControllerIcon size={24} weight="bold" />
            
          </Link>

          <Link href="/profile" onClick={() => setOpen(false)}>
            <UserIcon size={24} weight="bold" />
            
          </Link>

          <Link href="/about" onClick={() => setOpen(false)}>
            <InfoIcon size={24} weight="bold" />
         
          </Link>
        </nav>
      )}
    </div>
  );
}