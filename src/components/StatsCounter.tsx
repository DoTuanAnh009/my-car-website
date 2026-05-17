"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Users, ShieldCheck } from "lucide-react";

interface CounterProps {
  target: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
  inView: boolean;
}

function Counter({ target, duration = 2000, suffix = "", decimals = 0, inView }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const current = start + easeProgress * (target - start);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [inView, target, duration]);

  return (
    <span>
      {count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      label: "Siêu Xe Đã Bàn Giao",
      target: 1850,
      suffix: "+",
      icon: Trophy,
      description: "Mang tới các mẫu siêu xe đỉnh cao tuyển chọn",
    },
    {
      label: "Khách Hàng Hài Lòng",
      target: 99.8,
      suffix: "%",
      decimals: 1,
      icon: Users,
      description: "Tỷ lệ phản hồi 5 sao xuất sắc tuyệt đối",
    },
    {
      label: "Năm Uy Tín Showroom",
      target: 15,
      suffix: "+",
      icon: ShieldCheck,
      description: "Mạng lưới đại lý ủy quyền cao cấp được khẳng định",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          className="bg-surface border border-border/50 rounded-2xl p-8 flex flex-col items-center text-center shadow-premium relative group overflow-hidden"
        >
          {/* Ambient Glow Backdrop */}
          <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Icon Circle */}
          <div className="w-16 h-16 rounded-2xl bg-primary-container text-primary flex items-center justify-center mb-6 shadow-glow transition-transform duration-500 group-hover:rotate-6">
            <stat.icon className="w-8 h-8" />
          </div>

          {/* Large Stat Number */}
          <h3 className="text-4xl md:text-5xl font-black text-foreground mb-3 tracking-tight select-none">
            <Counter
              target={stat.target}
              suffix={stat.suffix}
              decimals={stat.decimals || 0}
              inView={isInView}
            />
          </h3>

          {/* Label */}
          <p className="text-sm font-extrabold text-primary uppercase tracking-widest mb-2">
            {stat.label}
          </p>

          {/* Description */}
          <p className="text-text-muted text-xs font-semibold leading-relaxed">
            {stat.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
