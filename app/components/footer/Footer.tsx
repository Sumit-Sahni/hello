"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      // Already on home — force a scroll-to-top instead of no-op
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.refresh();
    }
  };

  return (
    <footer className="bg-[#F5F5F7] text-[#6e6e73] text-xs px-4 sm:px-6 md:px-8 lg:px-16 py-8 sm:py-10 md:py-12 w-full max-h-fit">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        {/* Top: Divider Line */}
        <div className="border-t border-gray-300/60" />

        {/* Middle: Links - Perfectly Centered */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-12">
          <Link
            href="/about"
            className="text-[#6e6e73] hover:text-gray-900 transition-colors duration-200 hover:underline underline-offset-4"
          >
            About Us
          </Link>

          <Link
            href="/"
            onClick={handleHomeClick}
            className="text-[#6e6e73] hover:text-gray-900 transition-colors duration-200 hover:underline underline-offset-4"
          >
            Home
          </Link>
          <Link
            href="/contact"
            className="text-[#6e6e73] hover:text-gray-900 transition-colors duration-200 hover:underline underline-offset-4"
          >
            Contact
          </Link>
        </div>

        {/* Bottom: Legal - Perfectly Centered */}
        <div className="text-center space-y-2 pt-2 sm:pt-4">
          <p className="text-[10px] sm:text-xs text-gray-500 font-light tracking-wide">
            Copyright © 2024 - 2027 Climather. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;