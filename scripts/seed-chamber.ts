import { db, businessesTable, marketPricesTable, contentTable, eventsTable, investmentsTable, membersTable, requestsTable, settingsTable } from "@workspace/db";
import { businesses, marketPrices, newsItems, events, investments, businessRequests } from "../artifacts/erbil-chamber/data/mockData";

const toDate = (value: string | undefined) => value ? new Date(value) : null;
const toNumberString = (value: number | undefined) => String(value ?? 0);

async function seed() {
  for (const item of businesses) {
    await db.insert(businessesTable).values({
      id: item.id,
      name: item.name,
      nameAr: item.nameAr,
      nameKu: item.nameKu,
      category: item.category,
      subcategory: item.subcategory,
      description: item.description,
      membershipNumber: item.membershipNumber,
      membershipStatus: item.membershipStatus,
      memberSince: item.memberSince,
      expiryDate: item.expiryDate,
      yearsExperience: item.yearsExperience,
      employees: item.employees,
      address: item.address,
      city: "Erbil",
      phone: item.phone,
      whatsapp: item.whatsapp,
      email: item.email,
      website: item.website ?? null,
      products: item.products,
      services: item.services,
      rating: toNumberString(item.rating),
      reviewCount: item.reviewCount,
      isPremium: item.isPremium,
      isVerified: item.isVerified,
      owner: item.owner,
      lat: toNumberString(item.lat),
      lng: toNumberString(item.lng),
      workingHours: item.workingHours,
      colorAccent: item.colorAccent,
      status: item.isVerified ? "active" : "pending",
    }).onConflictDoNothing();
  }

  for (const item of marketPrices) {
    await db.insert(marketPricesTable).values({
      id: item.id,
      category: item.category,
      name: item.name,
      nameAr: item.nameAr,
      price: toNumberString(item.price),
      currency: item.currency,
      change: toNumberString(item.change),
      changePercent: toNumberString(item.changePercent),
      unit: item.unit,
      updatedAtLabel: item.updatedAt,
    }).onConflictDoNothing();
  }

  for (const item of newsItems) {
    await db.insert(contentTable).values({
      id: item.id,
      title: item.title,
      titleAr: item.titleAr,
      summary: item.summary,
      body: item.content,
      type: "news",
      category: item.category,
      status: "published",
      publishedAt: toDate(item.publishedAt),
      source: item.source,
      readTime: item.readTime,
    }).onConflictDoNothing();
  }

  for (const item of events) {
    await db.insert(eventsTable).values({
      id: item.id,
      title: item.title,
      type: item.type,
      date: item.date,
      time: item.time,
      location: item.location,
      description: item.description,
      organizer: item.organizer,
      registrationOpen: item.registrationOpen,
      attendees: item.attendees,
      maxAttendees: item.maxAttendees,
      featured: item.featured,
    }).onConflictDoNothing();
  }

  for (const item of investments) {
    await db.insert(investmentsTable).values(item).onConflictDoNothing();
  }

  for (const item of businessRequests) {
    await db.insert(requestsTable).values({
      id: item.id,
      type: item.type,
      title: item.title,
      description: item.description,
      company: item.company,
      budget: item.budget,
      deadline: item.deadline,
      postedAt: toDate(item.postedAt) ?? new Date(),
      responses: item.responses,
      isUrgent: item.isUrgent,
      status: "new",
      sector: item.type,
    }).onConflictDoNothing();
  }

  await db.insert(membersTable).values({
    id: "member-current",
    name: "Mohammed Al-Rashidi",
    company: "Al-Rashidi Trading Co.",
    nameAr: "محمد الرشيدي",
    category: "Import/Export",
    membershipNumber: "KCC-2020-0892",
    membershipStatus: "premium",
    memberSince: "2020-09-01",
    expiryDate: "2026-08-31",
    plan: "Premium",
    status: "active",
    joined: new Date("2020-09-01"),
  }).onConflictDoUpdate({
    target: membersTable.id,
    set: {
      name: "Mohammed Al-Rashidi",
      company: "Al-Rashidi Trading Co.",
      nameAr: "محمد الرشيدي",
      category: "Import/Export",
      membershipNumber: "KCC-2020-0892",
      membershipStatus: "premium",
      memberSince: "2020-09-01",
      expiryDate: "2026-08-31",
      plan: "Premium",
      status: "active",
    },
  });

  await db.insert(settingsTable).values({
    id: 1,
    chamberName: "Erbil Chamber of Commerce and Industry",
    contactEmail: "info@erbilchamber.org",
    contactPhone: "+964 750 123 4567",
    address: "Chamber Building, 60m Road, Erbil, Kurdistan Region",
    allowNewRegistrations: true,
    requireApproval: true,
  }).onConflictDoNothing();

  console.log("Chamber demo data seeded");
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});