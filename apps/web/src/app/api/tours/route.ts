import { NextResponse } from "next/server";
import { db, packages, destinations } from "@travel/db";
import { eq, asc } from "drizzle-orm";

// Always serve real-time dynamic tour catalog without stale edge caching
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const list = await db
      .select({
        id: packages.id,
        title: packages.title,
        slug: packages.slug,
        overview: packages.overview,
        coverImageUrl: packages.coverImageUrl,
        durationDays: packages.durationDays,
        durationNights: packages.durationNights,
        basePrice: packages.basePrice,
        promoPrice: packages.promoPrice,
        ratingAvg: packages.ratingAvg,
        reviewCount: packages.reviewCount,
        isActive: packages.isActive,
        destinationName: destinations.name,
      })
      .from(packages)
      .leftJoin(destinations, eq(packages.destinationId, destinations.id))
      .where(eq(packages.isActive, true))
      .orderBy(asc(packages.createdAt));

    // Map into frontend landing page tour format
    const formatted = list.map((pkg, idx) => {
      const isPromo = Boolean(pkg.promoPrice && parseFloat(pkg.promoPrice) > 0);
      const price = isPromo ? parseFloat(pkg.promoPrice!) : parseFloat(pkg.basePrice);
      const originalPrice = isPromo ? parseFloat(pkg.basePrice) : null;

      let category = "Day Trip";
      if (pkg.durationDays > 1) {
        category = "Overnight";
      } else if (pkg.destinationName?.toLowerCase().includes("baku")) {
        category = "City";
      } else if (
        pkg.title.toLowerCase().includes("mountain") ||
        pkg.title.toLowerCase().includes("highland") ||
        pkg.overview.toLowerCase().includes("mountain")
      ) {
        category = "Adventure";
      }

      return {
        id: pkg.id,
        slug: pkg.slug,
        badge:
          idx === 0
            ? "New Experience"
            : pkg.reviewCount > 150
            ? "Best Seller"
            : pkg.reviewCount > 80
            ? "Popular"
            : null,
        badgeColor:
          idx === 0
            ? "bg-cobalt text-white"
            : pkg.reviewCount > 150
            ? "bg-sun text-ink-heading font-bold"
            : "bg-cobalt-bright text-white",
        image: (() => {
          const fallbackBySlug: Record<string, string> = {
            "absheron-peninsula-day-trip": "/images/maiden-tower.jpg",
            "modern-baku-architecture-tour": "/images/baku-skyline.jpg",
            "gobustan-petroglyphs-mud-volcanoes": "/images/baku-maiden-tower-wide.jpg",
          };
          const raw = pkg.coverImageUrl || "/images/baku-old-city.jpg";
          const isOffTopicSeed = ["1548013146", "1486325212027", "1519181245277"].some((id) =>
            raw.includes(id)
          );
          return isOffTopicSeed ? fallbackBySlug[pkg.slug] || "/images/baku-old-city.jpg" : raw;
        })(),
        tags: [pkg.destinationName || "Azerbaijan", category, "Guided"],
        rating: parseFloat(pkg.ratingAvg) || 5.0,
        reviews: pkg.reviewCount || 0,
        title: pkg.title,
        desc: pkg.overview,
        duration: pkg.durationDays === 1 ? "1 day" : `${pkg.durationDays} days`,
        groupSize: "Up to 10",
        originalPrice,
        price,
        category,
      };
    });

    return NextResponse.json(
      { tours: formatted },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
          Pragma: "no-cache",
          Expires: "0",
        },
      }
    );
  } catch (error: any) {
    console.error("[tours public get error]:", error);
    return NextResponse.json(
      { error: "Failed to fetch public tours" },
      { status: 500 }
    );
  }
}
