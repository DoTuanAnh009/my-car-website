"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Gauge, Milestone, Fuel, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { carsData } from "@/data/cars";

export default function FeaturedCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  const slide = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 360;
      carouselRef.current.scrollTo({
        left: carouselRef.current.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount),
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Carousel Controls */}
      <div className="flex justify-end gap-3 mb-6 px-4 max-w-7xl mx-auto">
        <button
          onClick={() => slide("left")}
          className="w-10 h-10 rounded-lg bg-surface hover:bg-primary border border-border/50 flex items-center justify-center transition-colors hover:text-white"
          aria-label="Slide carousel left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => slide("right")}
          className="w-10 h-10 rounded-lg bg-surface hover:bg-primary border border-border/50 flex items-center justify-center transition-colors hover:text-white"
          aria-label="Slide carousel right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Draggable/Scrollable Wrapper */}
      <div
        ref={carouselRef}
        className="overflow-x-auto scrollbar-none pb-8 snap-x snap-mandatory flex justify-start w-full"
        style={{ scrollSnapType: "x mandatory", scrollBehavior: "smooth" }}
      >
        <div className="flex gap-6 px-6 md:px-12 mx-auto justify-center min-w-max">
          {carsData.slice(0, 5).map((car) => (
            <motion.article
              key={car.id}
              className="flex-shrink-0 w-80 bg-surface border border-border/60 rounded-xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-500 hover:-translate-y-2 group snap-start cursor-grab active:cursor-grabbing"
              whileHover={{ y: -8 }}
            >
              {/* Card Image */}
              <div className="relative h-48 overflow-hidden bg-[#0A0D14]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/10 to-transparent opacity-60" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2 pointer-events-none">
                  <span className="bg-primary text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-glow">
                    Đã kiểm định
                  </span>
                  <span className="bg-background/80 backdrop-blur-sm text-text-muted text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {car.fuel === "Electric" ? "Điện" : car.fuel === "Gasoline" ? "Xăng" : "Hybrid"}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">
                    {car.year} • {car.specs}
                  </span>
                  <h3 className="font-extrabold text-base text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {car.name}
                  </h3>
                </div>

                {/* Specs Icons */}
                <div className="grid grid-cols-3 gap-2 border-y border-border/40 py-3 text-[10px] font-bold text-text-muted">
                  <div className="flex flex-col items-center gap-1">
                    <Milestone className="w-4 h-4 text-primary" />
                    <span>{car.mileage.toLocaleString()} km</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Gauge className="w-4 h-4 text-primary" />
                    <span>{car.hp} HP</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Fuel className="w-4 h-4 text-primary" />
                    <span>{car.transmission === "Auto" ? "Tự động" : "Số sàn"}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-text-muted">
                      Giá bán
                    </span>
                    <span className="text-lg font-black text-primary">
                      ${car.price.toLocaleString()}
                    </span>
                  </div>

                  <Link
                    href={`/car/${car.id}`}
                    className="btn-ripple bg-primary/10 hover:bg-primary text-primary hover:text-white p-2.5 rounded-lg transition-all flex items-center justify-center gap-2 font-bold text-xs"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Chi tiết</span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
