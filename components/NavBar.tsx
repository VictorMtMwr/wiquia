"use client";

import { useState } from "react";
import { NAV } from "@/lib/company";
import { Icon } from "@/components/Icon";

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-surface/80 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-24 w-full max-w-[1280px] items-center justify-between px-6">
        <a href="#inicio" className="group flex shrink-0 items-center" aria-label="WIQUIA S.A.S. — Inicio">
          <img
            src="/logo-wiquia.png"
            alt="WIQUIA S.A.S. — Soluciones energéticas sostenibles"
            className="h-[4.5rem] w-auto object-contain object-left"
          />
        </a>

        <div className="hidden items-center gap-12 md:flex">
          {NAV.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`py-2 transition-colors ${
                index === 0
                  ? "border-b-2 border-secondary font-bold text-primary"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex">
          <a
            href="#cotiza"
            className="rounded bg-secondary-container px-6 py-3 font-label-bold text-label-bold text-on-secondary-container shadow-md transition duration-150 hover:bg-secondary hover:text-on-secondary hover:shadow-lg active:scale-95"
          >
            Cotiza tu proyecto
          </a>
        </div>

        <button
          type="button"
          className="p-2 text-primary md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menú"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      {open ? (
        <div className="space-y-3 border-t border-outline-variant bg-surface px-6 py-4 md:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-1 text-on-surface"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#cotiza"
            onClick={() => setOpen(false)}
            className="inline-flex rounded bg-secondary-container px-5 py-3 font-label-bold text-label-bold text-on-secondary-container"
          >
            Cotiza tu proyecto
          </a>
        </div>
      ) : null}
    </nav>
  );
}
