"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const links = ["works", "practice", "drawings", "about"];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <button className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? "close" : "menu"}
      </button>
      <Link href="/" aria-label="Matthew Lui, home">
        <Logo />
      </Link>
      <nav id="nav" className={open ? "nav open" : "nav"}>
        {links.map((l) => (
          <Link key={l} href={`/${l}`} aria-current={path === `/${l}` ? "page" : undefined} onClick={() => setOpen(false)}>
            {l}
          </Link>
        ))}
      </nav>
    </header>
  );
}
