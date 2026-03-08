"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-360 items-center justify-between px-5 md:px-12">
        <a
          href="#home"
          className="text-[16px] md:text-[18px] font-semibold tracking-[-0.02em] bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          PT. Anak Muda Nusantara
        </a>

        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-10 text-[15px] font-medium text-slate-900">
            <a href="#home" className="transition hover:text-indigo-500">
              Home
            </a>
            <a href="#services" className="transition hover:text-indigo-500">
              Services
            </a>
            <a href="#pricing" className="transition hover:text-indigo-500">
              Pricing
            </a>
            <a href="#portfolio" className="transition hover:text-indigo-500">
              Portfolio
            </a>
            <a href="#about" className="transition hover:text-indigo-500">
              About
            </a>
          </div>

          <a
            href="#contact"
            className="inline-flex h-12 items-center rounded-xl bg-slate-950 px-7 text-[15px] font-semibold text-white transition hover:opacity-90"
          >
            Konsultasi Gratis
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-900 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-[15px] font-medium text-slate-900">
            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className="transition hover:text-indigo-500"
            >
              Home
            </a>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="transition hover:text-indigo-500"
            >
              Services
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="transition hover:text-indigo-500"
            >
              Pricing
            </a>
            <a
              href="#portfolio"
              onClick={() => setIsOpen(false)}
              className="transition hover:text-indigo-500"
            >
              Portfolio
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="transition hover:text-indigo-500"
            >
              About
            </a>

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-slate-950 px-6 text-[14px] font-semibold text-white transition hover:opacity-90"
            >
              Konsultasi Gratis
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}