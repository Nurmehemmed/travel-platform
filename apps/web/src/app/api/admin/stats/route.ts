import { NextResponse } from "next/server";
import {
  db,
  users,
  packages,
  destinations,
  bookings,
  tourReservations,
  transferBookings,
  esimOrders,
  visaApplications,
} from "@travel/db";
import { eq, sql, desc, inArray } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth";
import { SERVICE_FLAGS } from "@/lib/service-flags";

export async function GET() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized access: Admin privileges required" },
        { status: 401 }
      );
    }

    const [
      [bookingRevResult],
      [tourResRevResult],
      [bookingCountResult],
      [pendingBookingCountResult],
      [tourResCountResult],
      [pendingTourResCountResult],
      [toursCountResult],
      [destsCountResult],
      [usersCountResult],
      recentBookings,
      recentTourReservations,
    ] = await Promise.all([
      db
        .select({ total: sql<string>`COALESCE(SUM(total_price), 0)` })
        .from(bookings)
        .where(eq(bookings.status, "confirmed")),
      db
        .select({ total: sql<string>`COALESCE(SUM(price), 0)` })
        .from(tourReservations)
        .where(inArray(tourReservations.status, ["confirmed", "completed"])),
      db.select({ count: sql<number>`COUNT(*)` }).from(bookings),
      db
        .select({ count: sql<number>`COUNT(*)` })
        .from(bookings)
        .where(eq(bookings.status, "pending")),
      db.select({ count: sql<number>`COUNT(*)` }).from(tourReservations),
      db
        .select({ count: sql<number>`COUNT(*)` })
        .from(tourReservations)
        .where(eq(tourReservations.status, "pending")),
      db
        .select({ count: sql<number>`COUNT(*)` })
        .from(packages)
        .where(eq(packages.isActive, true)),
      db.select({ count: sql<number>`COUNT(*)` }).from(destinations),
      db.select({ count: sql<number>`COUNT(*)` }).from(users),
      db
        .select({
          id: bookings.id,
          travelerCount: bookings.travelerCount,
          totalPrice: bookings.totalPrice,
          status: bookings.status,
          bookedAt: bookings.bookedAt,
          userName: users.name,
          userEmail: users.email,
          tourTitle: packages.title,
        })
        .from(bookings)
        .leftJoin(users, eq(bookings.userId, users.id))
        .leftJoin(
          sql`availability_slots`,
          sql`${bookings.slotId} = availability_slots.id`
        )
        .leftJoin(packages, sql`availability_slots.package_id = ${packages.id}`)
        .orderBy(desc(bookings.bookedAt))
        .limit(6),
      db
        .select({
          id: tourReservations.id,
          reservationNumber: tourReservations.reservationNumber,
          tourId: tourReservations.tourId,
          tourTitle: tourReservations.tourTitle,
          tourDate: tourReservations.tourDate,
          guests: tourReservations.guests,
          travelerName: tourReservations.travelerName,
          phoneNumber: tourReservations.phoneNumber,
          email: tourReservations.email,
          price: tourReservations.price,
          paymentMethod: tourReservations.paymentMethod,
          paymentStatus: tourReservations.paymentStatus,
          status: tourReservations.status,
          guideName: tourReservations.guideName,
          createdAt: tourReservations.createdAt,
        })
        .from(tourReservations)
        .orderBy(desc(tourReservations.createdAt))
        .limit(6),
    ]);

    // Active service metrics aligned with SERVICE_FLAGS
    let transfersCount = 0;
    let pendingTransfers = 0;
    let transfersRevenue = 0;
    if (SERVICE_FLAGS.transfer) {
      const [[tCount], [tPending], [tRev]] = await Promise.all([
        db.select({ count: sql<number>`COUNT(*)` }).from(transferBookings),
        db
          .select({ count: sql<number>`COUNT(*)` })
          .from(transferBookings)
          .where(eq(transferBookings.status, "pending")),
        db
          .select({ total: sql<string>`COALESCE(SUM(total_amount), 0)` })
          .from(transferBookings)
          .where(inArray(transferBookings.status, ["confirmed", "in_progress", "completed"])),
      ]);
      transfersCount = Number(tCount?.count || 0);
      pendingTransfers = Number(tPending?.count || 0);
      transfersRevenue = Number(tRev?.total || 0);
    }

    let esimsCount = 0;
    let pendingEsims = 0;
    let esimsRevenue = 0;
    if (SERVICE_FLAGS.esim) {
      const [[eCount], [ePending], [eRev]] = await Promise.all([
        db.select({ count: sql<number>`COUNT(*)` }).from(esimOrders),
        db
          .select({ count: sql<number>`COUNT(*)` })
          .from(esimOrders)
          .where(eq(esimOrders.status, "pending")),
        db
          .select({ total: sql<string>`COALESCE(SUM(price_usd), 0)` })
          .from(esimOrders)
          .where(inArray(esimOrders.status, ["confirmed", "delivered"])),
      ]);
      esimsCount = Number(eCount?.count || 0);
      pendingEsims = Number(ePending?.count || 0);
      esimsRevenue = Number(eRev?.total || 0);
    }

    let visasCount = 0;
    let pendingVisas = 0;
    let visasRevenue = 0;
    if (SERVICE_FLAGS.visa) {
      const [[vCount], [vPending], [vRev]] = await Promise.all([
        db.select({ count: sql<number>`COUNT(*)` }).from(visaApplications),
        db
          .select({ count: sql<number>`COUNT(*)` })
          .from(visaApplications)
          .where(eq(visaApplications.status, "received")),
        db
          .select({ total: sql<string>`COALESCE(SUM(total_amount), 0)` })
          .from(visaApplications)
          .where(eq(visaApplications.paymentStatus, "paid")),
      ]);
      visasCount = Number(vCount?.count || 0);
      pendingVisas = Number(vPending?.count || 0);
      visasRevenue = Number(vRev?.total || 0);
    }

    const totalRevenue =
      Number(bookingRevResult?.total || 0) +
      Number(tourResRevResult?.total || 0) +
      transfersRevenue +
      esimsRevenue +
      visasRevenue;

    const totalBookings =
      Number(bookingCountResult?.count || 0) +
      Number(tourResCountResult?.count || 0) +
      transfersCount +
      esimsCount +
      visasCount;

    const pendingBookings =
      Number(pendingBookingCountResult?.count || 0) +
      Number(pendingTourResCountResult?.count || 0) +
      pendingTransfers +
      pendingEsims +
      pendingVisas;

    return NextResponse.json({
      stats: {
        totalRevenue,
        totalBookings,
        pendingBookings,
        activeTours: Number(toursCountResult?.count || 0),
        totalUsers: Number(usersCountResult?.count || 0),
        totalDestinations: Number(destsCountResult?.count || 0),
        tourReservationsCount: Number(tourResCountResult?.count || 0),
        pendingTourReservations: Number(pendingTourResCountResult?.count || 0),
        transfersCount,
        pendingTransfers,
        esimsCount,
        pendingEsims,
        visasCount,
        pendingVisas,
      },
      recentBookings: recentBookings || [],
      recentTourReservations: recentTourReservations || [],
    });
  } catch (error: any) {
    console.error("[admin stats error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch admin stats" },
      { status: 500 }
    );
  }
}
