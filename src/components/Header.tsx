"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Calendar, Heart, Shield } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Trang chủ", href: "/" },
    { name: "Kho xe", href: "/inventory" },
    { name: "Giới thiệu", href: "/#about" },
    { name: "Tin tức", href: "/#blog" },
    { name: "Liên hệ", href: "/#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-background/80 backdrop-blur-md border-b border-border/50 shadow-premium"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-extrabold italic text-lg shadow-glow group-hover:scale-110 transition-transform duration-300">
              C
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Car<span className="text-primary italic">hub</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-semibold tracking-wide transition-colors relative py-1 ${
                    isActive
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/inventory"
              className="text-sm font-bold text-foreground/80 hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <Heart className="w-4.5 h-4.5" />
              <span>Yêu thích</span>
            </Link>
            
            <a
              href="#book-drive"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("book-drive")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-ripple bg-primary hover:bg-primary-hover px-5 py-2.5 rounded-lg text-sm font-extrabold tracking-wide shadow-glow transition-all flex items-center gap-2 hover:shadow-glow-lg text-white"
            >
              <Calendar className="w-4 h-4" />
              <span>Đặt lịch lái thử</span>
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-foreground/80 hover:text-primary transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
            />

            {/* Sidebar Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-surface border-l border-border z-50 shadow-premium p-6 flex flex-col justify-between"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded bg-primary flex items-center justify-center text-white font-extrabold italic text-sm">
                      C
                    </span>
                    <span className="text-lg font-extrabold">Carhub</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-text-muted hover:text-primary transition-colors"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-5">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-base font-bold tracking-wide transition-colors ${
                          isActive ? "text-primary" : "text-foreground/80 hover:text-primary"
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Call-to-actions at bottom of drawer */}
              <div className="space-y-4 pt-6 border-t border-border/50">
                <a
                  href="tel:+18005550199"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-border hover:border-primary rounded-lg text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Hotline: (800) 555-0199</span>
                </a>
                
                <a
                  href="#book-drive"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    document.getElementById("book-drive")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-extrabold shadow-glow"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Đặt lịch lái thử</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
