"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  TrendingUp,
  Sliders,
  Sparkles,
  Search,
  ThumbsUp,
  BookmarkCheck,
  Calendar,
  Star,
  Quote,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import ParticleBackground from "@/components/ParticleBackground";
import SearchBar from "@/components/SearchBar";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import StatsCounter from "@/components/StatsCounter";

export default function HomePage() {
  const heroImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAEiGoYBryKOjGNbPpit8afEL7BrImFVMjyFVEiGc8WaiNU6JpGaiaY3b0Ie-MCTpdI-K_yZL4Z7K4-UTgbttGju0e4ACvBRqoYMfDEQisPUqAFiD-fhrp07pI27_xuUF0Jspm4-cHbCwgqrfVCVfX3Sjv1fd2IxSj3H7_Kjg7fHcVvHVD7SDoGIUqQGSMuSnZH0rJ8JRmdnrm4aM4Xa2BzQfprvZ8ieGaM2SMjd1mhctAEXTtuUx1EYIoW2t-3NPO72iLuaV685vs",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCzJVimRmQ3a3PnrFxTBAchycrQLI93wi3PmCowyLS5afdd4J-GX-lGMeqfdEiLfi5PqTTmW-AP1fcoGRPtNd6RURFdUBS8gaFsdE8bZ4NT-sgljvbGqfww1f0kdoNujeDtzKGb5sCxBnUiHMaLrFKyzXsSyGazJXXXKnAUXshMK3WHqRPaFbXD7SEdJPyvIGWqQVt_UQQNde8OrcfVpzohCjYFjUiBfD6bbpMPysXhwJVgLgBuamI6an4Eo7MAL9-acZojJr3TT54",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuASia2-jO604nbjGPI2pZRHTgL4QyzJQvsnzQ7wRDx36Bvhr5rn4dvLvSrwt8yRWESxhkopP7Jnlttztx844GXpM2MxYj0hpR_exML9EUosw6Q18rvNeZej0vc06OBEEJPSMxNidcuYGwS8vVXX30wn7y9d4oPXxlsg1DwHnlJwrP5hfujhE8jq4YVvCsCg53C3rHXn0p_dE0WhXdeAlkYa8x_bZrMG9rsmfvZRmBU5BW-N8Wu-PeD-WdyJ33XbO6vaLJ1BOWsp5yI",
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const [consultName, setConsultName] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const [consultSuccess, setConsultSuccess] = useState(false);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroImages.length);
    }, 7000);
    return () => clearInterval(slideInterval);
  }, [heroImages.length]);

  const reviews = [
    {
      text: "Trải nghiệm đặt lịch lái thử tại Carhub cực kỳ nhanh chóng và chuyên nghiệp. Mức giá minh bạch giúp tôi hoàn toàn an tâm mà không phải thương lượng phức tạp. Đánh giá 5 sao!",
      author: "Alex Benedetto",
      role: "Nhà báo / Chuyên gia Ô tô",
      stars: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO58aB1JTUU11d1_bGUnLffmglA9Ej6IS3e99XX4LcJo1WP4KEsPt69ojuvwKkXYsOv7M4prJGJ209Z-nJh51H12mzm35-4sVhDR2Mh7ktZtQ4gn9UvEJOpZSh4cVk8MfJ36-nxUM_CyYz7MXPSFOKBGimy5vSiKx8Hc4nhhHsJfIT6-TpWB4uXbnRKDTQrCQMd3c9OqIc5585_FvSVBoLiFnJOKts5k-chj3I6tpMSYUFYmJDYayezshZol1V8wKT4qM31fiipO4",
    },
    {
      text: "Bộ lọc thông minh giúp tôi tìm chính xác chiếc Porsche 911 đúng cấu hình mong muốn chỉ trong vài giây. Kết nối đại lý lập tức và vô cùng minh bạch.",
      author: "Stephanie Bailey",
      role: "Giám đốc điều hành",
      stars: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY33i_r5Zu9i-Hgxry_H_S64_W0Q_ZDte2dL6NoO2J597EjrsKNad7Ej_fnAJLZftgleFgMWWSH6f2ntFE6f6XGN0XnpvwE6NVkCZ3y0NqmPDi-l3YREXHB_dd6WZ0vuEVGB1VTlL04NUS9Kw5kDwdwbwcTsgW_2lRSY8n9D6oP2FbgGa4UQn5lAp5uBWG3D6PYcnqs33YaRkDVGlx4pNbe3ZnzomQAlR_k9RVEOVBQBjGX3imHtfucQ_AHzb8VNOOCJWtBc-MeFY",
    },
  ];

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultName || !consultPhone) return;

    setConsultSuccess(true);
    setConsultName("");
    setConsultPhone("");
  };

  return (
    <>
      {/* AutoDealer LocalBusiness Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoDealer",
            "name": "Carhub Luxury Marketplace",
            "image": heroImages[0],
            "telephone": "+18005550199",
            "email": "contact@carhub-luxury.com",
            "priceRange": "$$$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "100 Premium Plaza",
              "addressLocality": "San Francisco",
              "addressRegion": "CA",
              "postalCode": "94103",
              "addressCountry": "US",
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "09:00",
              "closes": "19:00",
            },
          }),
        }}
      />

      <div className="relative w-full overflow-hidden">
        
        {/* CINEMATIC HERO SECTION */}
        <section className="relative min-h-[95vh] flex items-center justify-center bg-black pt-20">
          
          {/* Parallax Ken Burns Background Slider */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-cover bg-center kenburns-active"
                style={{ backgroundImage: `url(${heroImages[activeSlide]})` }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/45 z-10" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-background/90 z-10 pointer-events-none" />
          </div>

          {/* Canvas Particle Physics */}
          <ParticleBackground />

          {/* Hero Content Container */}
          <div className="max-w-7xl mx-auto px-6 w-full text-center relative z-20 flex flex-col items-center pt-12 md:pt-20 pb-32">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 shadow-glow"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Mạng Lưới Đại Lý Siêu Xe Ủy Quyền</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6 max-w-4xl leading-[1.1]"
            >
              Tìm Kiếm <span className="text-primary italic">Siêu Xe</span> Mơ Ước
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-text-muted text-base md:text-xl font-medium max-w-xl leading-relaxed mb-10"
            >
              Khám phá các dòng siêu xe độc bản đã qua kiểm định khắt khe, minh bạch thông tin thị trường và đặt lịch lái thử trực tiếp nhanh chóng.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link
                href="/inventory"
                className="btn-ripple bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl text-base font-extrabold tracking-wide shadow-glow flex items-center justify-center gap-2 hover:shadow-glow-lg"
              >
                <span>Xem Kho Xe Kiểm Định</span>
                <ChevronRight className="w-4.5 h-4.5" />
              </Link>
              
              <a
                href="#book-drive"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("book-drive")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-ripple border border-border hover:border-primary px-8 py-4 rounded-xl text-base font-bold tracking-wide bg-surface/50 backdrop-blur-sm transition-all hover:bg-surface/80 flex items-center justify-center gap-2"
              >
                <span>Đặt Lịch Tư Vấn VIP</span>
              </a>
            </motion.div>

          </div>

          {/* SearchBar Overlap Positioning */}
          <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-30">
            <SearchBar />
          </div>

        </section>

        {/* BRANDS & PARTNERS LISTING */}
        <section className="pt-24 pb-16 bg-background">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-text-muted/65 mb-8">
              Mạng lưới đối tác đại lý chính hãng ủy quyền
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 hover:opacity-50 transition-opacity duration-500 select-none">
              {["Tesla", "BMW", "Audi", "Porsche", "Mercedes-Benz", "McLaren"].map((brand) => (
                <span key={brand} className="text-xl md:text-2xl font-black tracking-tighter text-foreground">
                  {brand.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED INVENTORY CAROUSEL */}
        <section className="py-20 bg-background border-t border-border/40">
          <div className="max-w-7xl mx-auto px-6 mb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">
                  Gợi Ý Cho Bạn
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">
                  Siêu Xe Nổi Bật
                </h2>
              </div>
              <Link
                href="/inventory"
                className="text-sm font-extrabold text-primary hover:text-primary-hover flex items-center gap-1.5 group"
              >
                <span>Xem Toàn Bộ Kho Xe</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          
          {/* Slider */}
          <FeaturedCarousel />
        </section>

        {/* WHY CHOOSE CARHUB SECTION */}
        <section id="about" className="py-24 bg-surface border-t border-border/40 relative">
          <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-20 space-y-3">
              <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">
                Đằng Cấp Được Khẳng Định
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Sự khác biệt của Carhub
              </h2>
              <p className="text-text-muted text-sm font-medium">
                Tiêu chuẩn khắt khe không thỏa hiệp. Chúng tôi chỉ hợp tác với các đại lý uy tín hàng đầu nhằm mang đến sự tin tưởng tối đa.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: TrendingUp,
                  title: "Hơn 1 Triệu Xe Kiểm Định",
                  text: "Tiếp cận kho xe sang và siêu xe lớn nhất được tổng hợp từ các mạng lưới ủy quyền uy tín.",
                },
                {
                  icon: Sliders,
                  title: "Bộ Tìm Kiếm Thông Minh",
                  text: "Bộ lọc chính xác theo mã lực, quãng đường, dáng xe và khoảng giá bán minh bạch.",
                },
                {
                  icon: Sparkles,
                  title: "Mua Bán Minh Bạch 100%",
                  text: "Giá bán được niêm yết rõ ràng, cam kết giá tốt nhất trực tiếp từ đầu và không chi phí ẩn.",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-background border border-border/50 rounded-2xl p-8 hover:border-primary transition-all duration-300 shadow-premium"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-container text-primary flex items-center justify-center mb-6 shadow-glow">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-text-muted text-xs font-semibold leading-relaxed">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCROLL STATISTICS */}
        <section className="py-20 bg-background border-t border-border/40">
          <StatsCounter />
        </section>

        {/* CUSTOMER TESTIMONIALS */}
        <section id="blog" className="py-24 bg-surface border-t border-border/40 relative">
          <div className="max-w-4xl mx-auto px-6">
            
            <div className="text-center mb-16 space-y-2">
              <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">
                Trải Nghiệm Thực Tế
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
                Ý Kiến Khách Hàng
              </h2>
            </div>

            {/* Fading Testimonials Card */}
            <div className="bg-background border border-border/60 rounded-2xl p-8 md:p-12 shadow-premium relative">
              <Quote className="absolute top-8 left-8 w-12 h-12 text-primary/10 pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  <p className="text-base md:text-xl font-medium leading-relaxed italic text-foreground/90 relative z-10">
                    &ldquo;{reviews[activeReview].text}&rdquo;
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-border/40">
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={reviews[activeReview].avatar}
                        alt={reviews[activeReview].author}
                        className="w-12 h-12 rounded-full object-cover border border-border"
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-foreground">
                          {reviews[activeReview].author}
                        </h4>
                        <span className="text-[10px] font-bold text-text-muted">
                          {reviews[activeReview].role}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-1 text-primary">
                      {Array.from({ length: reviews[activeReview].stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReview(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeReview === idx ? "w-8 bg-primary" : "w-2 bg-border/80"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        </section>

        {/* HIGH-CONVERSION CTA CONSULTATION FORM */}
        <section id="book-drive" className="py-24 bg-background border-t border-border/40 relative">
          <div className="absolute inset-0 bg-radial-gradient from-primary/10 to-transparent pointer-events-none" />
          
          <div className="max-w-5xl mx-auto px-6">
            <div className="glassmorphism p-8 md:p-16 rounded-3xl border border-border bg-surface/80 shadow-premium-hover grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
              
              {/* Info col */}
              <div className="space-y-6">
                <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">
                  Đăng Ký Đặt Lịch
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Tư Vấn VIP & Lái Thử
                </h2>
                <p className="text-text-muted text-sm font-semibold leading-relaxed">
                  Bạn đã sẵn sàng tham quan showroom VIP hoặc tìm kiếm một mẫu siêu xe độc bản? Hãy gửi yêu cầu và chuyên viên tư vấn cao cấp của chúng tôi sẽ liên hệ lại trong vòng 15 phút.
                </p>
                <div className="flex items-center gap-4 text-xs font-bold text-text-muted">
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-primary" />
                    Đại Lý Ủy Quyền Chính Hãng
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-primary" />
                    Bảo Mật Thông Tin 100%
                  </span>
                </div>
              </div>

              {/* Form col */}
              <div className="bg-background/90 p-6 md:p-8 rounded-2xl border border-border/80 relative z-10 shadow-premium">
                <AnimatePresence mode="wait">
                  {!consultSuccess ? (
                    <motion.form
                      onSubmit={handleConsultSubmit}
                      className="space-y-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div>
                        <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-2 px-1">
                          Họ và Tên
                        </label>
                        <input
                          type="text"
                          required
                          value={consultName}
                          onChange={(e) => setConsultName(e.target.value)}
                          placeholder="Ví dụ: Nguyễn Văn A"
                          className="w-full bg-surface border border-border focus:border-primary rounded-lg py-3 px-4 text-sm font-semibold focus:outline-none placeholder:text-text-muted/40"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-2 px-1">
                          Số Điện Thoại
                        </label>
                        <input
                          type="tel"
                          required
                          value={consultPhone}
                          onChange={(e) => setConsultPhone(e.target.value)}
                          placeholder="Ví dụ: 090 123 4567"
                          className="w-full bg-surface border border-border focus:border-primary rounded-lg py-3 px-4 text-sm font-semibold focus:outline-none placeholder:text-text-muted/40"
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-ripple w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-extrabold tracking-wide shadow-glow flex items-center justify-center gap-2 hover:shadow-glow-lg pt-4"
                      >
                        <Calendar className="w-4.5 h-4.5" />
                        <span>Đăng Ký Tư Vấn VIP</span>
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      className="text-center py-8 space-y-4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 shadow-glow">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-extrabold text-foreground">
                        Đã Tiếp Nhận Yêu Cầu
                      </h3>
                      <p className="text-text-muted text-xs font-semibold leading-relaxed max-w-sm mx-auto">
                        Xin chân thành cảm ơn! Chuyên viên tư vấn cao cấp đã ghi nhận yêu cầu và sẽ liên hệ trực tiếp với bạn qua điện thoại ngay lập tức.
                      </p>
                      <button
                        onClick={() => setConsultSuccess(false)}
                        className="text-xs font-bold text-primary hover:underline block mx-auto pt-4"
                      >
                        Gửi một yêu cầu khác
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>

      </div>
    </>
  );
}
