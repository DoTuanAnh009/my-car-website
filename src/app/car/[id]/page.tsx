import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { carsData } from "@/data/cars";
import CarDetailClient from "./CarDetailClient";

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

// Generate static routes for SSG compilation
export async function generateStaticParams() {
  return carsData.map((car) => ({
    id: car.id,
  }));
}

// Dynamic SEO tags based on specific car parameters
export async function generateMetadata({ params }: { params: Promise<{ id: string }> | { id: string } }): Promise<Metadata> {
  const resolvedParams = await params;
  const car = carsData.find((c) => c.id === resolvedParams.id);
  if (!car) return { title: "Không tìm thấy xe" };

  return {
    title: `${car.year} ${car.name} - Thông số & Giá bán`,
    description: car.description,
    openGraph: {
      title: `${car.year} ${car.name} - Giá bán tốt nhất`,
      description: car.description,
      images: [{ url: car.image }],
    },
  };
}

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const resolvedParams = await params;
  const car = carsData.find((c) => c.id === resolvedParams.id);

  if (!car) {
    notFound();
  }

  return (
    <>
      {/* Product & Car structured rich JSON-LD data for Google indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": car.name,
            "image": car.images,
            "description": car.description,
            "sku": car.stockNo,
            "brand": {
              "@type": "Brand",
              "name": car.brand,
            },
            "offers": {
              "@type": "Offer",
              "url": `https://carhub-luxury.vercel.app/car/${car.id}`,
              "priceCurrency": "USD",
              "price": car.price,
              "itemCondition": "https://schema.org/UsedCondition",
              "availability": "https://schema.org/InStock",
            },
            "additionalProperty": [
              {
                "@type": "PropertyValue",
                "name": "Year",
                "value": car.year,
              },
              {
                "@type": "PropertyValue",
                "name": "Mileage",
                "value": `${car.mileage} miles`,
              },
              {
                "@type": "PropertyValue",
                "name": "Transmission",
                "value": car.transmission,
              },
              {
                "@type": "PropertyValue",
                "name": "Fuel Type",
                "value": car.fuel,
              },
              {
                "@type": "PropertyValue",
                "name": "Horsepower",
                "value": `${car.hp} HP`,
              },
            ],
          }),
        }}
      />

      <div className="bg-background min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Breadcrumbs Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-text-muted mb-8 select-none">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/inventory" className="hover:text-primary transition-colors">
              Kho xe
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground truncate">{car.name}</span>
          </div>

          {/* Return CTA */}
          <Link
            href="/inventory"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-primary hover:text-primary-hover mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Trở lại kho xe</span>
          </Link>

          {/* client Interactive Shell */}
          <CarDetailClient car={car} />

        </div>
      </div>
    </>
  );
}
