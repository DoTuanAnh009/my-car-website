"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchBar() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [brand, setBrand] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const brands = ["Tesla", "BMW", "Audi", "Mercedes-Benz", "Porsche", "McLaren"];
  const bodyTypes = ["Sedan", "SUV", "Coupe", "Hatchback", "Spider"];
  const prices = [
    { label: "Dưới $30k", value: "30000" },
    { label: "Dưới $50k", value: "50000" },
    { label: "Dưới $100k", value: "100000" },
    { label: "Dưới $150k", value: "150000" },
    { label: "Không giới hạn", value: "" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build query params
    const params = new URLSearchParams();
    if (keyword) params.append("search", keyword);
    if (brand) params.append("brand", brand);
    if (bodyType) params.append("bodyType", bodyType);
    if (maxPrice) params.append("maxPrice", maxPrice);

    router.push(`/inventory?${params.toString()}`);
  };

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto z-30 relative px-4">
      {/* Search Bar Container */}
      <form
        onSubmit={handleSearch}
        className="glassmorphism p-4 md:p-6 rounded-2xl shadow-premium border border-border/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-surface/90"
      >
        {/* Keyword Search */}
        <div className="relative md:col-span-3">
          <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-2 px-1">
            Tìm tên xe
          </label>
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4.5 h-4.5 text-text-muted" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Ví dụ: Model 3, M5..."
              className="w-full bg-background border border-border/60 focus:border-primary rounded-lg py-3 pl-11 pr-4 text-sm font-semibold focus:outline-none focus:ring-0 placeholder:text-text-muted/50"
            />
          </div>
        </div>

        {/* Brand Dropdown */}
        <div className="relative md:col-span-3">
          <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-2 px-1">
            Hãng xe
          </label>
          <button
            type="button"
            onClick={() => toggleDropdown("brand")}
            className="w-full bg-background border border-border/60 hover:border-primary rounded-lg py-3 px-4 text-sm font-semibold focus:outline-none flex items-center justify-between transition-colors"
          >
            <span className={brand ? "text-foreground" : "text-text-muted/50"}>
              {brand || "Tất cả hãng"}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === "brand" ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {activeDropdown === "brand" && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 bg-surface border border-border rounded-lg shadow-premium max-h-60 overflow-y-auto z-50 p-1.5"
                >
                  <li
                    onClick={() => { setBrand(""); setActiveDropdown(null); }}
                    className="flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-md cursor-pointer hover:bg-surface-hover transition-colors"
                  >
                    <span>Tất cả hãng</span>
                    {!brand && <Check className="w-4 h-4 text-primary" />}
                  </li>
                  {brands.map((b) => (
                    <li
                      key={b}
                      onClick={() => { setBrand(b); setActiveDropdown(null); }}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-md cursor-pointer hover:bg-surface-hover transition-colors"
                    >
                      <span>{b}</span>
                      {brand === b && <Check className="w-4 h-4 text-primary" />}
                    </li>
                  ))}
                </motion.ul>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Body Type Dropdown */}
        <div className="relative md:col-span-2">
          <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-2 px-1">
            Dáng xe
          </label>
          <button
            type="button"
            onClick={() => toggleDropdown("bodyType")}
            className="w-full bg-background border border-border/60 hover:border-primary rounded-lg py-3 px-4 text-sm font-semibold focus:outline-none flex items-center justify-between transition-colors"
          >
            <span className={bodyType ? "text-foreground" : "text-text-muted/50"}>
              {bodyType || "Mọi dáng xe"}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === "bodyType" ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {activeDropdown === "bodyType" && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 bg-surface border border-border rounded-lg shadow-premium max-h-60 overflow-y-auto z-50 p-1.5"
                >
                  <li
                    onClick={() => { setBodyType(""); setActiveDropdown(null); }}
                    className="flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-md cursor-pointer hover:bg-surface-hover transition-colors"
                  >
                    <span>Mọi dáng xe</span>
                    {!bodyType && <Check className="w-4 h-4 text-primary" />}
                  </li>
                  {bodyTypes.map((t) => (
                    <li
                      key={t}
                      onClick={() => { setBodyType(t); setActiveDropdown(null); }}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-md cursor-pointer hover:bg-surface-hover transition-colors"
                    >
                      <span>{t}</span>
                      {bodyType === t && <Check className="w-4 h-4 text-primary" />}
                    </li>
                  ))}
                </motion.ul>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Max Price Dropdown */}
        <div className="relative md:col-span-2">
          <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-2 px-1">
            Giá tối đa
          </label>
          <button
            type="button"
            onClick={() => toggleDropdown("maxPrice")}
            className="w-full bg-background border border-border/60 hover:border-primary rounded-lg py-3 px-4 text-sm font-semibold focus:outline-none flex items-center justify-between transition-colors"
          >
            <span className={maxPrice ? "text-foreground" : "text-text-muted/50"}>
              {maxPrice ? `$${Number(maxPrice).toLocaleString()}` : "Mọi mức giá"}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === "maxPrice" ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {activeDropdown === "maxPrice" && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 bg-surface border border-border rounded-lg shadow-premium max-h-60 overflow-y-auto z-50 p-1.5"
                >
                  {prices.map((p) => (
                    <li
                      key={p.label}
                      onClick={() => { setMaxPrice(p.value); setActiveDropdown(null); }}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-md cursor-pointer hover:bg-surface-hover transition-colors"
                    >
                      <span>{p.label}</span>
                      {maxPrice === p.value && <Check className="w-4 h-4 text-primary" />}
                    </li>
                  ))}
                </motion.ul>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 w-full">
          <button
            type="submit"
            className="btn-ripple w-full bg-primary hover:bg-primary-hover text-white rounded-lg h-12 px-6 font-extrabold shadow-glow flex items-center justify-center gap-2"
            aria-label="Submit search filters"
          >
            <Search className="w-4.5 h-4.5" />
            <span>Tìm xe</span>
          </button>
        </div>
      </form>
    </div>
  );
}
