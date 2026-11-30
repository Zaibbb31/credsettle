'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { Cancel01Icon, Menu01Icon, TelephoneIcon } from '@inkheart/core-solid-rounded';

/**
 * Responsive navigation bar:
 * - Desktop (md+): 3-column grid centering the 25%-larger CredSettle logo,
 *   with left pill links and right Book a call CTA.
 * - Mobile (<md): Full-width white strip with CredSettle logo on the left
 *   and an interactive hamburger menu on the right.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Mobile White Strip (< md) */}
      <div className="md:hidden relative w-full bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] px-4">
        <div className="max-w-8xl mx-auto h-16 flex items-center justify-between">
          {/* Left: CredSettle Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.svg"
              alt="CredSettle"
              className="h-7 w-auto"
            />
          </Link>

          {/* Right: Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100/90 text-slate-800 hover:bg-slate-200/70 transition-colors duration-150"
          >
            <HugeiconsIcon
              icon={mobileOpen ? Cancel01Icon : Menu01Icon}
              size={20}
              className="text-slate-800"
            />
          </button>
        </div>

        {/* Mobile Overlay Dropdown Menu (floats over hero without shifting layout) */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Primary"
            className="absolute left-0 right-0 top-full z-50 bg-white px-4 pb-5 pt-2 shadow-[0_8px_20px_rgba(15,23,42,0.06)] flex flex-col gap-2"
          >
            <Link
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-normal text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="#services"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-normal text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors"
            >
              Services
            </Link>
            <Link
              href="#blogs"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-normal text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors"
            >
              Blogs
            </Link>
            <Link
              href="#book-call"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2.5 h-[50px] px-6 rounded-full text-sm font-medium text-white bg-[#1F5EFF] hover:bg-[#154ed8] shadow-[0_2px_10px_rgba(31,94,255,0.18)] transition-all duration-200"
            >
              <HugeiconsIcon icon={TelephoneIcon} size={16} className="text-white" />
              <span>Book a call</span>
            </Link>
          </nav>
        )}
      </div>

      {/* Desktop Navbar (md+) */}
      <div className="hidden md:block pt-5 px-6 lg:px-8">
        <div className="max-w-8xl mx-auto grid grid-cols-3 items-center gap-4">
          {/* Left Side: Pill Navigation Container */}
          <div className="justify-self-start">
            <nav
              aria-label="Primary"
              className="inline-flex items-center gap-6 lg:gap-7 h-[50px] px-6 lg:px-7 rounded-full bg-slate-100/90 backdrop-blur-xl shadow-[0_2px_8px_rgba(15,23,42,0.04)] text-sm font-normal text-slate-600"
            >
              <Link
                href="#about"
                className="hover:text-slate-950 transition-colors duration-150 whitespace-nowrap"
              >
                About Us
              </Link>
              <Link
                href="#services"
                className="hover:text-slate-950 transition-colors duration-150 whitespace-nowrap"
              >
                Services
              </Link>
              <Link
                href="#blogs"
                className="hover:text-slate-950 transition-colors duration-150 whitespace-nowrap"
              >
                Blogs
              </Link>
            </nav>
          </div>

          {/* Center: Horizontally Centered CredSettle Logo (+25% larger) */}
          <div className="justify-self-center">
            <Link href="/" className="flex items-center justify-center shrink-0">
              <img
                src="/logo.svg"
                alt="CredSettle"
                className="h-[35px] w-auto"
              />
            </Link>
          </div>

          {/* Right Side: Book a call CTA pill */}
          <div className="justify-self-end">
            <Link
              href="#book-call"
              className="inline-flex items-center gap-2.5 h-[50px] px-6 lg:px-7 rounded-full text-sm font-medium text-white bg-[#1F5EFF] hover:bg-[#154ed8] shadow-[0_2px_10px_rgba(31,94,255,0.18)] hover:shadow-[0_4px_14px_rgba(31,94,255,0.24)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <HugeiconsIcon icon={TelephoneIcon} size={16} className="text-white" />
              <span>Book a call</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
