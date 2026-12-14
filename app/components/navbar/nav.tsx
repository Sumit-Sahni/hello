"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronRight, Menu, X, Home, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home", icon: <Home size={20} /> },
  { href: "/about", label: "Who we are" },
  { href: "/contact", label: "Partners with us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLeftBar, setShowLeftBar] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Auto-close mobile menu on scroll
      if (isOpen && currentScrollY > 10) {
        setIsOpen(false);
      }

      // Show left bar on scroll
      setShowLeftBar(currentScrollY > 0);

      // Navbar hide/show logic - WORKS GLOBALLY
      if (currentScrollY > 50) {
        // Scrolling down - hide navbar
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        }
        // Scrolling up - show navbar
        else {
          setIsVisible(true);
        }
      } else {
        // At top of page - always show
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    // Use throttled scroll for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledScroll);
  }, [lastScrollY, isOpen]);

  return (
    <>
      {/* Main Navbar - with hide/show animation */}
      <motion.nav
        initial={{ y: 0 }}
        animate={{
          y: isVisible ? 0 : -120,
          transition: { duration: 0.3, ease: "easeInOut" },
        }}
        className="fixed top-0 left-0 right-0 w-full bg-linear-to-br text-black libertinus-sans-regular z-50 py-3 lg:p-3 shadow"
      >
        <div className="mx-auto lg:w-[80%] flex items-center justify-between px-4 lg:px-0 pt-2">
          {/* Left group: Logo + Desktop links */}
          <div className="flex items-center gap-8 lg:gap-12">
            {/* Logo */}
            <Link href="/" className="tracking-wider shrink-0">
              <span className="text-[#003566] text-md px-2 libertinus-sans-regular">  <span className="inline-block align-center text-[1.2em] leading-none">
            C
          </span>LIMATHER</span>™
            </Link>

            {/* Desktop Menu - starts right after the logo, left-aligned */}
            <ul className="hidden lg:flex items-center gap-8 text-sm">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`hover:underline ${
                      pathname === href
                        ? "underline underline-offset-4 decoration-black text-black font-medium"
                        : "text-black/70"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu - Positioned below navbar */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="lg:hidden absolute left-0 w-full bg-[#100E09] shadow-md z-40 overflow-auto max-h-[80vh]"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{ top: "100%" }}
            >
              <ul className="flex flex-col">
                {navLinks.map(({ href, label }, index) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Link
                      href={href}
                      className={`inter-sub-heading py-4 md:py-6 px-6 flex justify-between items-center border-t-0 border-gray-700 border-b-[0.1px] ${
                        pathname === href
                          ? "underline underline-offset-4 text-white bg-gray-800"
                          : "text-gray-200 hover:bg-gray-800"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {label}
                      <ChevronRight className="text-gray-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer to prevent content jump when navbar hides */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
}