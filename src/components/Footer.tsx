"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
} from "lucide-react";

// Custom Facebook Icon because lucide-react in this environment is missing it
const FacebookIconCustom = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

// Custom YouTube Icon because lucide-react in this environment is missing it
const YoutubeIconCustom = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

// Custom Instagram Icon because lucide-react in this environment is missing it
const InstagramIconCustom = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// Custom Twitter/X Icon because lucide-react in this environment is missing it
const TwitterIconCustom = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setEmail("");
    }, 1500);
  };

  return (
    <footer className="bg-[#080B10] text-foreground border-t border-border/40 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand & Introduction */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-extrabold italic text-lg shadow-glow">
              C
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Car<span className="text-primary italic">hub</span>
            </span>
          </Link>
          <p className="text-text-muted text-sm leading-relaxed max-w-sm">
            Nâng tầm trải nghiệm xe sang với danh sách các dòng xe thể thao và siêu xe đã qua kiểm định khắt khe, minh bạch thị trường và đặt lịch lái thử trực tiếp dễ dàng.
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: FacebookIconCustom, href: "https://facebook.com" },
              { icon: InstagramIconCustom, href: "https://instagram.com" },
              { icon: YoutubeIconCustom, href: "https://youtube.com" },
              { icon: TwitterIconCustom, href: "https://twitter.com" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface hover:bg-primary border border-border/50 flex items-center justify-center hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <social.icon className="w-4.5 h-4.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Dynamic Navigation Columns */}
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary mb-6">
            Kho Xe Sang
          </h4>
          <ul className="space-y-4 text-sm font-semibold">
            {[
              { name: "Phân khúc Tesla", href: "/inventory?brand=Tesla" },
              { name: "Hiệu năng BMW M", href: "/inventory?brand=BMW" },
              { name: "Dòng Audi Sportback", href: "/inventory?brand=Audi" },
              { name: "Dòng Mercedes Coupe", href: "/inventory?brand=Mercedes-Benz" },
              { name: "Xe Đã Kiểm Định", href: "/inventory" },
            ].map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.href}
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Showroom & Dealer Info */}
        <div className="space-y-6">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary">
            Liên Hệ Showroom
          </h4>
          <div className="space-y-4 text-sm font-semibold text-text-muted">
            <a
              href="tel:+18005550199"
              className="flex items-center gap-3 hover:text-primary transition-colors"
            >
              <Phone className="w-4.5 h-4.5 text-primary shrink-0" />
              <span>+1 (800) 555-0199</span>
            </a>
            <a
              href="mailto:contact@carhub-luxury.com"
              className="flex items-center gap-3 hover:text-primary transition-colors"
            >
              <Mail className="w-4.5 h-4.5 text-primary shrink-0" />
              <span>contact@carhub-luxury.com</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
              <span>100 Premium Plaza, Showroom Cầu Giấy, Hà Nội</span>
            </div>
          </div>
        </div>

        {/* Newsletter & Map Card */}
        <div className="space-y-6">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary">
            Nhận Bản Tin VIP
          </h4>
          <p className="text-text-muted text-xs font-semibold leading-relaxed">
            Nhận thông báo sớm nhất ngay khi siêu xe độc bản cập bến kho xe.
          </p>

          <form onSubmit={handleSubscribe} className="relative flex items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={success || submitting}
              placeholder={success ? "Đăng ký thành công!" : "Nhập email của bạn..."}
              className="w-full bg-surface border border-border/60 focus:border-primary rounded-lg py-3 pl-4 pr-12 text-sm font-semibold focus:outline-none focus:ring-0 placeholder:text-text-muted/60 disabled:opacity-80 transition-colors"
              required
            />
            <button
              type="submit"
              disabled={success || submitting || !email}
              className="absolute right-1.5 p-2 bg-primary hover:bg-primary-hover text-white rounded-md transition-all shadow-glow hover:shadow-glow-lg disabled:opacity-50"
              aria-label="Submit newsletter form"
            >
              {success ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <Send className={`w-4 h-4 ${submitting ? "animate-pulse" : ""}`} />
              )}
            </button>
          </form>

          {/* Luxury styled maps placeholder card */}
          <div className="relative group rounded-lg overflow-hidden h-24 border border-border/40 bg-surface flex items-center justify-between p-4 cursor-pointer hover:border-primary transition-all duration-300">
            {/* Dark Styled Map Graphics */}
            <div className="absolute inset-0 bg-radial-gradient from-surface-hover to-surface opacity-30 pointer-events-none" />
            <div className="z-10">
              <p className="text-xs font-extrabold text-foreground tracking-wide">
                Showroom Trung Tâm Hà Nội
              </p>
              <p className="text-[10px] text-text-muted font-bold mt-1">
                Thứ 2 - Thứ 7: 9:00 - 19:00
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 z-10">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-border/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-semibold text-text-muted gap-4">
        <p>© 2026 Carhub. Bảo lưu mọi quyền.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-primary transition-colors">
            Chính sách bảo mật
          </Link>
          <Link href="/terms" className="hover:text-primary transition-colors">
            Điều khoản dịch vụ
          </Link>
          <Link href="/cookies" className="hover:text-primary transition-colors">
            Tùy chọn Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
}
