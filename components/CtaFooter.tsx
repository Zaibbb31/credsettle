'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight01Icon,
  Facebook02Icon,
  InstagramIcon,
  Linkedin02Icon,
} from '@inkheart/core-solid-rounded';

const TEAM_AVATARS = [
  { bg: 'bg-[#DCEBFF]', skin: '#D9A077', hair: '#1E293B', shirt: '#1F5EFF' },
  { bg: 'bg-[#E2E8F0]', skin: '#C6865C', hair: '#0F172A', shirt: '#334155' },
  { bg: 'bg-[#E0F2FE]', skin: '#EAB696', hair: '#475569', shirt: '#0B1733' },
  { bg: 'bg-[#EFF6FF]', skin: '#B97A57', hair: '#1E293B', shirt: '#2563EB' },
];

const LANGUAGES = ['En', 'Hi', 'Ta', 'Bn'];

/**
 * Combined CTA section and dark-navy footer card resting over a soft sky-blue gradient.
 */
export default function CtaFooter() {
  const [activeLang, setActiveLang] = useState('En');

  return (
    <div
      id="book-call"
      className="w-full bg-gradient-to-b from-white via-[#1F5EFF]/20 to-[#1F5EFF] pt-16 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8"
    >
      {/* Top CTA Block */}
      <section className="max-w-8xl mx-auto text-center pb-16 sm:pb-24">
        <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight leading-[1.12]">
          <span className="block text-[#0B1733]">Talk to someone who</span>
          <span className="block text-[#8E9DB5]">listens without judgment</span>
        </h2>

        <p className="mt-5 text-sm sm:text-base font-normal text-slate-500 leading-relaxed max-w-md mx-auto">
          Fifteen minutes with a settlement specialist. You will leave knowing how much you can save and your exact path forward—before you commit.
        </p>

        {/* Team Avatars + Book a call CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-normal text-slate-500">Our team</span>
            <div className="flex -space-x-2.5">
              {TEAM_AVATARS.map((member, index) => (
                <div
                  key={index}
                  className={`w-9 h-9 rounded-full ${member.bg} ring-2 ring-white shadow-[0_1px_4px_rgba(15,23,42,0.08)] overflow-hidden flex items-end justify-center`}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 36 36" className="w-full h-full">
                    <circle cx="18" cy="14" r="6" fill={member.hair} />
                    <circle cx="18" cy="15" r="5" fill={member.skin} />
                    <path
                      d="M7 36c0-6.5 4.9-10.5 11-10.5S29 29.5 29 36"
                      fill={member.shirt}
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          <a
            href="#book-call"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-[#1F5EFF] hover:bg-[#154ed8] shadow-[0_2px_10px_rgba(31,94,255,0.2)] hover:shadow-[0_4px_14px_rgba(31,94,255,0.28)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a call</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} className="text-white" />
          </a>
        </div>
      </section>

      {/* Rounded Dark-Navy Footer Card */}
      <footer className="max-w-8xl mx-auto rounded-[28px] bg-[#0B1733] text-white p-8 sm:p-12 lg:p-14 shadow-[0_6px_28px_rgba(11,23,51,0.1)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Brand, Tagline & Get in touch */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center">
                <img
                  src="/logo.svg"
                  alt="CredSettle"
                  className="h-7 w-auto brightness-0 invert"
                />
              </Link>
              <p className="text-sm font-normal text-slate-400 leading-relaxed max-w-xs">
                Direct-to-bank loan settlement and debt resolution, built for your peace of mind.
              </p>
            </div>

            <a
              href="#book-call"
              className="inline-flex items-center gap-2 text-xs font-medium text-white hover:text-blue-200 transition-colors w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              <span>Get in touch</span>
            </a>
          </div>

          {/* Right Column: Links, Contact Us & Location */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs sm:text-sm font-normal text-slate-300 lg:justify-end"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link href="#about" className="hover:text-white transition-colors">
                About Us
              </Link>
              <Link href="#services" className="hover:text-white transition-colors">
                Services
              </Link>
              <Link href="#blogs" className="hover:text-white transition-colors">
                Blogs
              </Link>
              <Link href="#book-call" className="hover:text-white transition-colors">
                Contact
              </Link>
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:max-w-md lg:ml-auto w-full">
              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-white">Contact Us</h3>
                <p className="text-xs font-normal text-slate-400">+91 80 4568 7744</p>
                <p className="text-xs font-normal text-slate-400">hello@credsettle.com</p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-white">Location</h3>
                <p className="text-xs font-normal text-slate-400">DLF Cyber City, Phase 2</p>
                <p className="text-xs font-normal text-slate-400">Gurugram, Haryana 122002</p>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Divider */}
        <div className="h-px w-full bg-white/10 my-8 sm:my-10" />

        {/* Bottom Bar: Socials, Copyright & Language */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <a
              href="#facebook"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <HugeiconsIcon icon={Facebook02Icon} size={16} />
            </a>
            <a
              href="#linkedin"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <HugeiconsIcon icon={Linkedin02Icon} size={16} />
            </a>
            <a
              href="#instagram"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <HugeiconsIcon icon={InstagramIcon} size={16} />
            </a>
          </div>

          <p className="text-xs font-normal text-slate-400 text-center">
            © 2026 CredSettle — All rights reserved
          </p>

          <div className="flex flex-col items-center sm:items-end gap-1">
            <span className="text-[11px] font-normal text-slate-500">Language</span>
            <div className="flex items-center gap-3 text-xs font-normal">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setActiveLang(lang)}
                  className={`transition-colors cursor-pointer ${
                    activeLang === lang
                      ? 'text-[#60A5FA] font-medium'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
