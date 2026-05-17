"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Milestone,
  Gauge,
  Fuel,
  MapPin,
  Calendar,
  Phone,
  MessageSquare,
  CheckCircle,
  Hash,
  Shield,
  Info,
} from "lucide-react";
import { Car } from "@/data/cars";

interface CarDetailClientProps {
  car: Car;
}

export default function CarDetailClient({ car }: CarDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadMsg, setLeadMsg] = useState(
    `Xin chào, tôi rất quan tâm và muốn đặt lịch lái thử chiếc ${car.year} ${car.name}. Vui lòng liên hệ lại với tôi để sắp xếp lịch hẹn!`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;

    setBookingSuccess(true);
    setLeadName("");
    setLeadPhone("");
  };

  const specsItems = [
    { label: "Đời xe", value: car.year.toString(), icon: Calendar },
    { label: "Số Odo", value: `${car.mileage.toLocaleString()} km`, icon: Milestone },
    { label: "Mã lực", value: `${car.hp} HP`, icon: Gauge },
    { label: "Hộp số", value: car.transmission === "Auto" ? "Tự động" : "Số sàn", icon: Fuel },
    { label: "Nhiên liệu", value: car.fuel === "Electric" ? "Điện" : car.fuel === "Gasoline" ? "Xăng" : "Hybrid", icon: Fuel },
    { label: "Tốc độ tối đa", value: car.topSpeed, icon: Gauge },
    { label: "Tăng tốc 0-100 km/h", value: car.acceleration, icon: Gauge },
    { label: "Tầm hoạt động", value: car.range || "Không áp dụng", icon: Gauge },
    { label: "Màu ngoại thất", value: car.extColor, icon: Info },
    { label: "Màu nội thất", value: car.intColor, icon: Info },
    { label: "Mã số xe", value: car.stockNo, icon: Hash },
    { label: "Showroom", value: car.location, icon: MapPin },
  ];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start relative">
        
        {/* LEFT COLUMN: Gallery, Specs Dashboard, Description */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Header Title Grid (Visible on desktop mobile split) */}
          <div className="space-y-4">
            <span className="bg-primary/10 border border-primary/30 text-primary text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-widest inline-block shadow-glow">
              Xe Đã Kiểm Định
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              {car.name}
            </h1>
            <p className="text-text-muted text-sm font-semibold flex items-center gap-1.5">
              <MapPin className="w-4.5 h-4.5 text-primary" />
              <span>{car.location} • Đã Kiểm Định Kỹ Lưỡng</span>
            </p>
          </div>

          {/* Cinematic Hover Zoom Image Gallery */}
          <div className="space-y-4">
            {/* Main Preview Screen */}
            <div
              className="relative w-full h-[320px] md:h-[480px] bg-[#0A0D14] border border-border rounded-2xl overflow-hidden cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={car.images[activeImage]}
                alt={`${car.name} detail view`}
                className="w-full h-full object-cover transition-transform duration-100 ease-out"
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: isHovering ? "scale(2)" : "scale(1)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Hover Zoom Tip */}
              <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-md text-[10px] font-extrabold text-text-muted uppercase tracking-wider flex items-center gap-1 pointer-events-none select-none border border-border/40">
                <Info className="w-3 h-3 text-primary animate-pulse" />
                <span>Di chuột để phóng to chi tiết</span>
              </div>
            </div>

            {/* Thumbnails Row */}
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
              {car.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-24 md:w-32 h-16 md:h-20 shrink-0 bg-[#0A0D14] border-2 rounded-lg overflow-hidden transition-all duration-300 ${
                    activeImage === idx ? "border-primary scale-95" : "border-border/60 hover:border-primary/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${car.name} thumbnail`}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Specs Dashboard Grid (Staggered Animation) */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight border-b border-border/40 pb-3">
              Thông số kỹ thuật chi tiết
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {specsItems.map((spec, idx) => {
                const IconComp = spec.icon;
                return (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="bg-surface border border-border/60 rounded-xl p-4 flex gap-3 shadow-premium hover:border-primary/30 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary-container text-primary flex items-center justify-center shrink-0">
                      <IconComp className="w-4.5 h-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-text-muted block">
                        {spec.label}
                      </span>
                      <span className="text-xs md:text-sm font-extrabold text-foreground block">
                        {spec.value}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Description Body Copy */}
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight border-b border-border/40 pb-3">
              Đánh giá chuyên môn từ Showroom
            </h2>
            <p className="text-text-muted text-sm md:text-base font-semibold leading-relaxed">
              {car.description}
            </p>
            <div className="flex gap-4 items-center bg-surface/50 p-4 rounded-xl border border-border/45 mt-4">
              <Shield className="w-6 h-6 text-primary shrink-0" />
              <p className="text-xs font-semibold text-text-muted leading-relaxed">
                Mẫu xe này đã hoàn thành bài kiểm tra kỹ thuật 150 điểm khắt khe từ đội ngũ kỹ thuật viên cao cấp, cam kết tính pháp lý sạch 100% và đủ điều kiện áp dụng các gói bảo hành cao cấp.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Sticky Side Lead Form */}
        <aside className="lg:col-span-1 h-fit lg:sticky lg:top-24 mt-10 lg:mt-0">
          <div className="glassmorphism p-6 md:p-8 rounded-2xl border border-border/80 bg-surface/90 shadow-premium relative overflow-hidden space-y-6">
            
            {/* Header info */}
            <div className="pb-4 border-b border-border/40">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-text-muted block">
                Giá bán niêm yết công khai
              </span>
              <h2 className="text-3xl font-black text-primary mt-1">
                ${car.price.toLocaleString()}
              </h2>
              <p className="text-[10px] font-bold text-text-muted mt-1 leading-relaxed">
                Đã bao gồm chi phí kiểm định kỹ thuật 150 bước. Chưa bao gồm thuế VAT và lệ phí trước bạ đăng ký.
              </p>
            </div>

            {/* Lead Form */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                Đặt lịch lái thử VIP
              </h3>

              {bookingSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-3 bg-primary/10 border border-primary/20 rounded-xl"
                >
                  <CheckCircle className="w-10 h-10 text-primary mx-auto shadow-glow rounded-full" />
                  <h4 className="font-extrabold text-sm text-foreground">
                    Đã Tiếp Nhận Đăng Ký
                  </h4>
                  <p className="text-[10px] font-semibold text-text-muted px-4 leading-relaxed">
                    Cảm ơn bạn! Chuyên viên tư vấn cao cấp đã ghi nhận thông tin đăng ký và sẽ liên hệ trực tiếp hỗ trợ bạn trong vòng 15 phút.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-3.5">
                  <div>
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Họ và Tên của bạn"
                      className="w-full bg-background border border-border/70 focus:border-primary rounded-lg py-2.5 px-3.5 text-xs font-semibold focus:outline-none placeholder:text-text-muted/40"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="Số Điện Thoại liên hệ"
                      className="w-full bg-background border border-border/70 focus:border-primary rounded-lg py-2.5 px-3.5 text-xs font-semibold focus:outline-none placeholder:text-text-muted/40"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      value={leadMsg}
                      onChange={(e) => setLeadMsg(e.target.value)}
                      placeholder="Lời nhắn gửi tới showroom..."
                      className="w-full bg-background border border-border/70 focus:border-primary rounded-lg py-2.5 px-3.5 text-xs font-semibold focus:outline-none placeholder:text-text-muted/40 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-ripple w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-extrabold tracking-wide shadow-glow flex items-center justify-center gap-1.5 hover:shadow-glow-lg"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Gửi yêu cầu đặt lịch</span>
                  </button>
                </form>
              )}
            </div>

            {/* Direct Connect Buttons */}
            <div className="space-y-3 pt-4 border-t border-border/40">
              <a
                href="https://wa.me/18005550199"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ripple w-full py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Nhắn tin qua WhatsApp</span>
              </a>

              <a
                href="tel:+18005550199"
                className="w-full py-3 border border-border hover:border-primary hover:text-primary rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>Gọi Hotline: (800) 555-0199</span>
              </a>
            </div>

          </div>
        </aside>

      </div>

      {/* MOBILE FLOATING CTA BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-md border-t border-border/80 p-4 flex gap-4 shadow-premium">
        <a
          href="https://wa.me/18005550199"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-[#25D366] text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#book-drive"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("book-drive")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex-1 py-3 bg-primary text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-glow"
        >
          <Calendar className="w-4 h-4" />
          <span>Đặt lịch lái thử VIP</span>
        </a>
      </div>
    </>
  );
}
