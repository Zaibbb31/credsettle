'use client';

import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon } from '@inkheart/core-solid-rounded';

const BLOG_POSTS = [
  {
    image: '/blogs/blog-1.jpg',
    titlePrimary: 'What banks actually',
    titleMuted: 'look for',
    href: '#blogs',
  },
  {
    image: '/blogs/blog-2.jpg',
    titlePrimary: 'Stopping recovery calls',
    titleMuted: 'with dignity',
    href: '#blogs',
  },
  {
    image: '/blogs/blog-3.jpg',
    titlePrimary: 'Rebuilding your credit',
    titleMuted: 'after settlement',
    href: '#blogs',
  },
];

/**
 * Three-column editorial blog section placed directly above the CTA & Footer.
 */
export default function BlogsSection() {
  return (
    <section id="blogs" className="py-16 lg:py-24 bg-white">
      <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight leading-tight">
            <span className="text-[#0B1733]">Settlement </span>
            <span className="text-[#8E9DB5]">insights</span>
          </h2>

          <Link
            href="#blogs"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0B1733] hover:text-[#1F5EFF] transition-colors shrink-0"
          >
            <span>All posts</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
          </Link>
        </div>

        {/* Three Editorial Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.titlePrimary}
              href={post.href}
              className="group relative block aspect-[1.08/1] rounded-2xl overflow-hidden bg-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.04)]"
            >
              <img
                src={post.image}
                alt={`${post.titlePrimary} ${post.titleMuted}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08152C]/85 via-[#08152C]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="text-base sm:text-[17px] leading-snug tracking-tight">
                  <span className="font-medium text-white">{post.titlePrimary}</span>{' '}
                  <span className="font-normal text-white/75">{post.titleMuted}</span>
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
