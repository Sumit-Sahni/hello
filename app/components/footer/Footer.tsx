"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.refresh();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const linkClass =
    "text-[#6e6e73] hover:text-gray-900 transition-colors duration-200 hover:underline underline-offset-4";

  return (
    <footer className="w-full bg-[#F5F5F7] px-4 py-12 text-[#6e6e73] sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Top divider */}
        <div className="border-t border-gray-300/60" />

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 sm:gap-8 sm:py-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              onClick={handleHomeClick}
              className="inline-block text-lg tracking-[-0.02em] text-gray-900"
            >
              <span className="text-[#003566] text-md  libertinus-sans-regular">
                {" "}
                <span className="inline-block align-center text-[1.2em] leading-none">
                  C
                </span>
                LIMATHER.
              </span>
              ™
            </Link>

            {/* Socials */}
            {/* <div className="mt-5 flex items-center gap-4">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "X", href: "https://x.com" },
                { label: "YouTube", href: "https://youtube.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-xs text-[#6e6e73] transition-colors hover:text-gray-900"
                >
                  {s.label}
                </a>
              ))}
            </div> */}
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-900">
                  Company
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/about" className={linkClass}>
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className={linkClass}>
                      Contact
                    </Link>
                  </li>
                  <li></li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-900">
                  Products
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <p> Sparkling Water</p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-900">
                  Support
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="mailto:hello@climather.com" className={linkClass}>
                      info@climather.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-300/60 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-[11px] font-light tracking-wide text-gray-500 sm:text-xs">
              Copyright © 2024 - 2027 Climather Co. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs">
              {/* <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
              <Link href="/terms" className={linkClass}>
                Terms of Service
              </Link>
              <Link href="/cookies" className={linkClass}>
                Cookie Preferences
              </Link> */}
              <button
                type="button"
                onClick={scrollToTop}
                className="cursor-pointer text-[#6e6e73] transition-colors hover:text-gray-900"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
