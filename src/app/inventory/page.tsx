"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  SlidersHorizontal,
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  RotateCcw,
  Gauge,
  Milestone,
  Fuel,
  Eye,
  MapPin,
  Calendar,
  X,
} from "lucide-react";
import { carsData, Car } from "@/data/cars";

function InventoryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Active filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedBodies, setSelectedBodies] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(350000);
  const [selectedTrans, setSelectedTrans] = useState<string[]>([]);
  const [selectedFuels, setSelectedFuels] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("default");
  
  // Layout and mobile drawers
  const [isGridView, setIsGridView] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Accordion toggle states
  const [openAccordions, setOpenAccordions] = useState({
    brand: true,
    body: true,
    price: true,
    transmission: false,
    fuel: false,
  });

  // Load URL search parameters on mount
  useEffect(() => {
    const search = searchParams.get("search");
    const brand = searchParams.get("brand");
    const bodyType = searchParams.get("bodyType");
    const maxP = searchParams.get("maxPrice");

    if (search) setSearchTerm(search);
    if (brand) setSelectedBrands([brand]);
    if (bodyType) setSelectedBodies([bodyType]);
    if (maxP) setMaxPrice(Number(maxP));
  }, [searchParams]);

  // Sync state to URL params for SEO sharing
  const syncParamsToUrl = (
    search: string,
    brands: string[],
    bodies: string[],
    price: number,
    trans: string[],
    fuels: string[]
  ) => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (brands.length === 1) params.append("brand", brands[0]);
    if (bodies.length === 1) params.append("bodyType", bodies[0]);
    if (price < 350000) params.append("maxPrice", price.toString());

    router.push(`/inventory?${params.toString()}`, { scroll: false });
  };

  const handleBrandChange = (brand: string) => {
    const nextBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    setSelectedBrands(nextBrands);
    syncParamsToUrl(searchTerm, nextBrands, selectedBodies, maxPrice, selectedTrans, selectedFuels);
  };

  const handleBodyChange = (body: string) => {
    const nextBodies = selectedBodies.includes(body)
      ? selectedBodies.filter((b) => b !== body)
      : [...selectedBodies, body];
    setSelectedBodies(nextBodies);
    syncParamsToUrl(searchTerm, selectedBrands, nextBodies, maxPrice, selectedTrans, selectedFuels);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextPrice = Number(e.target.value);
    setMaxPrice(nextPrice);
    syncParamsToUrl(searchTerm, selectedBrands, selectedBodies, nextPrice, selectedTrans, selectedFuels);
  };

  const handleTransChange = (t: string) => {
    setSelectedTrans((prev) => (prev.includes(t) ? prev.filter((item) => item !== t) : [...prev, t]));
  };

  const handleFuelChange = (f: string) => {
    setSelectedFuels((prev) => (prev.includes(f) ? prev.filter((item) => item !== f) : [...prev, f]));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedBrands([]);
    setSelectedBodies([]);
    setMaxPrice(350000);
    setSelectedTrans([]);
    setSelectedFuels([]);
    router.push("/inventory", { scroll: false });
  };

  const toggleAccordion = (section: keyof typeof openAccordions) => {
    setOpenAccordions((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Filter listings dynamically
  const filteredCars = carsData
    .filter((car) => {
      // Keyword matching
      if (
        searchTerm &&
        !car.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !car.specs.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }
      // Brand matching
      if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand)) {
        return false;
      }
      // Body type matching
      if (selectedBodies.length > 0 && !selectedBodies.includes(car.bodyType)) {
        return false;
      }
      // Max price matching
      if (car.price > maxPrice) {
        return false;
      }
      // Transmission matching
      if (selectedTrans.length > 0 && !selectedTrans.includes(car.transmission)) {
        return false;
      }
      // Fuel matching
      if (selectedFuels.length > 0 && !selectedFuels.includes(car.fuel)) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "year-desc") return b.year - a.year;
      return 0; // Default stock order
    });

  const sidebarFilters = (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-border/40">
        <span className="text-sm font-extrabold text-white flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span>Bộ lọc Tìm kiếm</span>
        </span>
        <button
          onClick={resetFilters}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Đặt lại</span>
        </button>
      </div>

      {/* Keyword Input */}
      <div className="space-y-2">
        <label className="text-[10px] font-extrabold uppercase tracking-widest text-primary px-1">
          Tìm tên xe
        </label>
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              syncParamsToUrl(e.target.value, selectedBrands, selectedBodies, maxPrice, selectedTrans, selectedFuels);
            }}
            placeholder="Nhập ví dụ: M5, Carrera..."
            className="w-full bg-background border border-border/60 focus:border-primary rounded-lg py-2.5 pl-9 pr-3 text-xs font-semibold focus:outline-none placeholder:text-text-muted/40"
          />
        </div>
      </div>

      {/* Accordion 1: Make/Brand */}
      <div className="border-b border-border/30 pb-4">
        <button
          onClick={() => toggleAccordion("brand")}
          className="w-full flex items-center justify-between py-2 text-xs font-extrabold text-foreground uppercase tracking-widest hover:text-primary transition-colors focus:outline-none"
        >
          <span>Hãng xe ({selectedBrands.length})</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openAccordions.brand ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {openAccordions.brand && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-3 space-y-2.5 pl-1"
            >
              {["Tesla", "BMW", "Audi", "Mercedes-Benz", "Porsche", "McLaren"].map((brand) => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer select-none text-xs font-semibold text-text-muted hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className="accent-primary w-3.5 h-3.5 rounded border-border"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accordion 2: Price Limit */}
      <div className="border-b border-border/30 pb-4">
        <button
          onClick={() => toggleAccordion("price")}
          className="w-full flex items-center justify-between py-2 text-xs font-extrabold text-foreground uppercase tracking-widest hover:text-primary transition-colors focus:outline-none"
        >
          <span>Khoảng Giá</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openAccordions.price ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {openAccordions.price && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pl-1 space-y-3"
            >
              <div className="flex justify-between items-center text-xs font-bold text-foreground">
                <span>$20,000</span>
                <span className="text-primary font-black">${maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="20000"
                max="350000"
                step="5000"
                value={maxPrice}
                onChange={handlePriceChange}
                className="w-full accent-primary bg-background h-1.5 rounded-lg border-none"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accordion 3: Body Style */}
      <div className="border-b border-border/30 pb-4">
        <button
          onClick={() => toggleAccordion("body")}
          className="w-full flex items-center justify-between py-2 text-xs font-extrabold text-foreground uppercase tracking-widest hover:text-primary transition-colors focus:outline-none"
        >
          <span>Dáng xe ({selectedBodies.length})</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openAccordions.body ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {openAccordions.body && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-3 space-y-2.5 pl-1"
            >
              {["Sedan", "SUV", "Coupe", "Hatchback", "Spider"].map((body) => (
                <label key={body} className="flex items-center gap-3 cursor-pointer select-none text-xs font-semibold text-text-muted hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={selectedBodies.includes(body)}
                    onChange={() => handleBodyChange(body)}
                    className="accent-primary w-3.5 h-3.5 rounded border-border"
                  />
                  <span>{body}</span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accordion 4: Transmission */}
      <div className="border-b border-border/30 pb-4">
        <button
          onClick={() => toggleAccordion("transmission")}
          className="w-full flex items-center justify-between py-2 text-xs font-extrabold text-foreground uppercase tracking-widest hover:text-primary transition-colors focus:outline-none"
        >
          <span>Hộp số ({selectedTrans.length})</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openAccordions.transmission ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {openAccordions.transmission && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-3 space-y-2.5 pl-1"
            >
              {["Auto", "Manual"].map((t) => (
                <label key={t} className="flex items-center gap-3 cursor-pointer select-none text-xs font-semibold text-text-muted hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={selectedTrans.includes(t)}
                    onChange={() => handleTransChange(t)}
                    className="accent-primary w-3.5 h-3.5 rounded border-border"
                  />
                  <span>{t === "Auto" ? "Tự động" : "Số sàn"}</span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accordion 5: Fuel Type */}
      <div className="pb-2">
        <button
          onClick={() => toggleAccordion("fuel")}
          className="w-full flex items-center justify-between py-2 text-xs font-extrabold text-foreground uppercase tracking-widest hover:text-primary transition-colors focus:outline-none"
        >
          <span>Nhiên liệu ({selectedFuels.length})</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openAccordions.fuel ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {openAccordions.fuel && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-3 space-y-2.5 pl-1"
            >
              {["Electric", "Gasoline", "Hybrid"].map((f) => (
                <label key={f} className="flex items-center gap-3 cursor-pointer select-none text-xs font-semibold text-text-muted hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={selectedFuels.includes(f)}
                    onChange={() => handleFuelChange(f)}
                    className="accent-primary w-3.5 h-3.5 rounded border-border"
                  />
                  <span>{f === "Electric" ? "Điện" : f === "Gasoline" ? "Xăng" : "Hybrid"}</span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-28 min-h-screen">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* DESKTOP SIDEBAR FILTER */}
          <aside className="hidden lg:block w-72 shrink-0 bg-surface border border-border/70 rounded-2xl p-6 shadow-premium h-fit sticky top-24">
            {sidebarFilters}
          </aside>

          {/* INVENTORY CONTENT GRID */}
          <section className="flex-grow space-y-6">
            
            {/* Top Bar (Results count, view toggle, sorting) */}
            <div className="bg-surface border border-border/60 rounded-xl p-4 shadow-premium flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-text-muted">
                  Hiển thị <span className="text-primary font-extrabold">{filteredCars.length}</span> mẫu xe sang phù hợp bộ lọc
                </p>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary py-2.5 px-4 rounded-lg text-xs font-extrabold transition-all border border-primary/20"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Bộ lọc</span>
                </button>

                {/* Sort Option Dropdown */}
                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-background border border-border/80 rounded-lg text-xs font-semibold py-2 px-3 focus:outline-none focus:border-primary text-foreground cursor-pointer"
                  >
                    <option value="default">Sắp xếp mặc định</option>
                    <option value="price-asc">Giá: Thấp đến Cao</option>
                    <option value="price-desc">Giá: Cao đến Thấp</option>
                    <option value="year-desc">Đời xe: Mới nhất</option>
                  </select>
                </div>

                {/* Layout Grid/List Toggle */}
                <div className="hidden sm:flex border border-border/60 rounded-lg p-1 bg-background/50">
                  <button
                    onClick={() => setIsGridView(true)}
                    className={`p-1.5 rounded ${isGridView ? "bg-primary text-white" : "text-text-muted hover:text-foreground"} transition-all`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsGridView(false)}
                    className={`p-1.5 rounded ${!isGridView ? "bg-primary text-white" : "text-text-muted hover:text-foreground"} transition-all`}
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Live Cars Listings */}
            <AnimatePresence mode="popLayout">
              {filteredCars.length > 0 ? (
                <motion.div
                  layout
                  className={
                    isGridView
                      ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                      : "space-y-6"
                  }
                >
                  {filteredCars.map((car) => {
                    const isGrid = isGridView;
                    return (
                      <motion.article
                        layout
                        key={car.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className={`bg-surface border border-border/60 rounded-xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 group flex ${
                          isGrid ? "flex-col" : "flex-col md:flex-row h-auto md:h-60"
                        }`}
                      >
                        {/* Image Panel */}
                        <div className={`relative bg-[#0A0D14] shrink-0 overflow-hidden ${isGrid ? "h-48" : "w-full md:w-80 h-48 md:h-full"}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className="bg-primary text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-glow">
                              Đã kiểm định
                            </span>
                          </div>
                        </div>

                        {/* Content Panel */}
                        <div className={`p-5 flex flex-col justify-between flex-grow ${isGrid ? "" : "md:pl-6"}`}>
                          <div className="space-y-3">
                            <div className="space-y-1">
                              <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest">
                                {car.year} • {car.specs}
                              </span>
                              <h3 className="font-extrabold text-base md:text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                {car.name}
                              </h3>
                              <p className="text-[10px] text-text-muted flex items-center gap-1 font-bold">
                                <MapPin className="w-3 h-3 text-primary" />
                                <span>{car.location}</span>
                              </p>
                            </div>

                            {/* Specs icons row */}
                            <div className="grid grid-cols-3 gap-1.5 border-y border-border/40 py-2.5 text-[9px] font-bold text-text-muted">
                              <div className="flex items-center gap-1.5 justify-center">
                                <Milestone className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span>{car.mileage.toLocaleString()} km</span>
                              </div>
                              <div className="flex items-center gap-1.5 justify-center">
                                <Gauge className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span>{car.hp} HP</span>
                              </div>
                              <div className="flex items-center gap-1.5 justify-center">
                                <Fuel className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span>{car.transmission === "Auto" ? "Tự động" : "Số sàn"}</span>
                              </div>
                            </div>
                          </div>

                          {/* Price & button */}
                          <div className="flex items-center justify-between pt-4">
                            <div className="flex flex-col">
                              <span className="text-[8px] font-extrabold uppercase tracking-widest text-text-muted">
                                Giá niêm yết
                              </span>
                              <span className="text-lg font-black text-primary">
                                ${car.price.toLocaleString()}
                              </span>
                            </div>

                            <Link
                              href={`/car/${car.id}`}
                              className="btn-ripple bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 font-extrabold text-xs shadow-glow hover:shadow-glow-lg"
                            >
                              <Eye className="w-4 h-4" />
                              <span>Chi tiết</span>
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface border border-border rounded-xl p-12 text-center shadow-premium"
                >
                  <SlidersHorizontal className="w-12 h-12 text-primary mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-extrabold text-foreground mb-2">
                    Không tìm thấy mẫu xe phù hợp
                  </h3>
                  <p className="text-xs font-semibold text-text-muted max-w-sm mx-auto mb-6">
                    Chúng tôi không tìm thấy mẫu xe đã kiểm định nào phù hợp với bộ lọc hiện tại của bạn. Vui lòng mở rộng phạm vi tìm kiếm hoặc đặt lại bộ lọc.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="btn-ripple bg-primary hover:bg-primary-hover text-white py-2.5 px-6 rounded-lg text-xs font-extrabold shadow-glow"
                  >
                    Đặt lại bộ lọc
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </section>
        </div>
      </div>

      {/* MOBILE FILTER SIDE DRAWER */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm lg:hidden"
            />

            {/* Bottom sliding filter list */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-surface border-t border-border z-50 shadow-premium p-6 rounded-t-3xl overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between pb-4 border-b border-border/50 mb-6">
                <span className="text-sm font-extrabold text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  <span>Tùy chọn Tìm kiếm</span>
                </span>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-2 text-text-muted hover:text-primary transition-colors"
                  aria-label="Close filters menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {sidebarFilters}
              
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full mt-8 py-3.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-extrabold shadow-glow"
              >
                Áp dụng Bộ lọc ({filteredCars.length} xe)
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default function InventoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-bold text-text-muted animate-pulse">Đang tải kho xe...</p>
          </div>
        </div>
      }
    >
      <InventoryContent />
    </Suspense>
  );
}
