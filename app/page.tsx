'use client';

import Navbar from '@/components/Navbar';
import RevolvingLogos from '@/components/RevolvingLogos';
import SettlementCalculator from '@/components/SettlementCalculator';
import SettlementSteps from '@/components/SettlementSteps';
import WhyUsSection from '@/components/WhyUsSection';
import ServicesSection from '@/components/ServicesSection';
import CredibilitySection from '@/components/CredibilitySection';
import TestimonialSection from '@/components/TestimonialSection';
import FaqSection from '@/components/FaqSection';
import BlogsSection from '@/components/BlogsSection';
import CtaFooter from '@/components/CtaFooter';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  CheckmarkCircle02Icon,
  StarIcon,
  TelephoneIcon,
} from '@inkheart/core-solid-rounded';

const REVIEW_PLATFORMS = [
  {
    name: 'Google',
    logo: '/ggle.png',
    rating: '4.6/5',
    label: 'Excellent',
    reviews: '2000+ reviews',
  },
  {
    name: 'Trustpilot',
    logo: '/trustpilot.svg',
    rating: '4.6/5',
    label: 'Excellent',
    reviews: '2000+ reviews',
  },
];

function RatingStars() {
  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <HugeiconsIcon key={i} icon={StarIcon} size={14} className="text-amber-400" />
      ))}
      <span className="relative inline-flex w-[14px] h-[14px]">
        <HugeiconsIcon icon={StarIcon} size={14} className="text-slate-200" />
        <span className="absolute inset-y-0 left-0 w-[60%] overflow-hidden">
          <HugeiconsIcon icon={StarIcon} size={14} className="text-amber-400 shrink-0" />
        </span>
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-clip selection:bg-[#1F5EFF] selection:text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-88px)] flex items-center py-12 lg:py-20 bg-white overflow-hidden">
        {/* Hero Foreground Container */}
        <div className="relative z-10 w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Side: Minimal, Empathetic Heading, Subheading & Single CTA */}
            <div className="lg:col-span-6 lg:pt-3 space-y-5 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.875rem] font-medium tracking-tight text-slate-900 leading-[1.15]">
                Live Debt-Free With{' '}
                <span className="text-[#1F5EFF] font-semibold">
                  India&apos;s Best Loan Settlement Company
                </span>
              </h1>

              <p className="text-base sm:text-lg font-normal text-slate-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
                No more sleepless nights or recovery calls—we negotiate directly with banks so you can start fresh with dignity.
              </p>

              {/* Single Hero CTA Button */}
              <div className="flex items-center justify-center lg:justify-start pt-1">
                <a
                  href="#book-call"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium text-white bg-[#1F5EFF] hover:bg-[#154ed8] shadow-[0_2px_10px_rgba(31,94,255,0.18)] hover:shadow-[0_4px_14px_rgba(31,94,255,0.24)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <HugeiconsIcon icon={TelephoneIcon} size={17} className="text-white" />
                  <span>Book a free call</span>
                </a>
              </div>

              {/* Reviews Card (Google & Trustpilot in a Single Row on Mobile & Desktop) */}
              <div className="pt-2 flex justify-center lg:justify-start">
                <div className="w-full max-w-xl rounded-2xl sm:rounded-full bg-white px-4 sm:px-7 py-3 sm:py-3.5 shadow-[0_2px_14px_rgba(15,23,42,0.05)] grid grid-cols-2 sm:flex sm:flex-row items-center sm:justify-between gap-3 sm:gap-6">
                  {REVIEW_PLATFORMS.map((platform) => (
                    <div
                      key={platform.name}
                      className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 min-w-0"
                    >
                      <img
                        src={platform.logo}
                        alt={platform.name}
                        className="h-4 sm:h-6 w-auto object-contain shrink-0"
                      />
                      <div className="flex flex-col items-center sm:items-start text-center sm:text-left leading-tight">
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <RatingStars />
                          <span className="text-[11px] sm:text-xs font-medium text-slate-800">
                            {platform.rating}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] sm:text-[11px] font-normal text-slate-500 whitespace-nowrap">
                          <span className="font-medium text-slate-800">
                            {platform.label}
                          </span>{' '}
                          | {platform.reviews}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Step-Revolving Circle of Bank Logos with Centered CredSettle Logo */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <RevolvingLogos />
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 shadow-[0_2px_10px_rgba(31,94,255,0.08)]">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} className="text-[#1F5EFF]" />
                <span className="text-xs sm:text-sm font-medium text-[#1F5EFF] tracking-wide">
                  Settlements Achieved With Banks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Settlement Estimator Section */}
      <SettlementCalculator />

      {/* Three-Step Settlement Timeline */}
      <SettlementSteps />

      {/* Why Us Section */}
      <WhyUsSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Credibility & Media Section */}
      <CredibilitySection />

      {/* Testimonial Section */}
      <TestimonialSection />

      {/* FAQ Section */}
      <FaqSection />

      {/* Blogs Section */}
      <BlogsSection />

      {/* CTA & Footer Section */}
      <CtaFooter />
    </div>
  );
}
