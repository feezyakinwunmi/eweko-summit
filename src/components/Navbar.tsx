"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "/about" },
  { label: "Speakers", href: "/speakers" },
  { label: "Agenda", href: "/agenda" },
  { label: "Exhibition", href: "/exhibition" },
  { label: "Sponsorship", href: "/sponsorship" },
  { label: "Partners", href: "/partners" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-eas pt-4">
        <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#102414]/90 px-4 py-3 text-white backdrop-blur-md md:px-5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Eweko"
              className="h-10 w-30 rounded-full object-cover"
            />

            <div className="hidden leading-tight sm:block">
              <div className="text-sm font-medium">Agribusiness Summit</div>
              <div className="text-xs text-white/55">2027</div>
            </div>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/register"
              className="inline-flex h-9 items-center rounded-full bg-[#558244] px-4 text-sm font-medium text-white transition-colors hover:bg-[#659951]"
            >
              Register interest
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="rounded-lg border border-white/10 p-2 lg:hidden"
          >
            {open ? (
              <X size={20} strokeWidth={1.5} />
            ) : (
              <Menu size={20} strokeWidth={1.5} />
            )}
          </button>
        </nav>

        {open && (
          <div className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#102414] p-2 text-white lg:hidden">
            <div className="flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-lg bg-[#558244] px-4 py-3 text-center text-sm font-medium"
              >
                Register your interest
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
