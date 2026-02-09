import { PrismaClient } from "@prisma/client";
import accounts from "../../../data/accounts.json";
import reps from "../../../data/reps.json";
import deals from "../../../data/deals.json";
import activities from "../../../data/activities.json";
import targets from "../../../data/targets.json";

const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction(async (tx) => {
    for (const a of accounts as any[]) {
      await tx.account.create({
        data: {
          id: a.account_id,
          name: a.name,
          industry: a.industry,
          segment: a.segment
        }
      });
    }

    for (const r of reps as any[]) {
      await tx.rep.create({
        data: {
          id: r.rep_id,
          name: r.name
        }
      });
    }

    for (const d of deals as any[]) {
      await tx.deal.create({
        data: {
          id: d.deal_id,
          stage: d.stage,
          amount: d.amount,
          createdAt: new Date(d.created_at),
          closedAt: d.closed_at ? new Date(d.closed_at) : null,
          accountId: d.account_id,
          repId: d.rep_id
        }
      });
    }

    for (const a of activities as any[]) {
      await tx.activity.create({
        data: {
          id: a.activity_id,
          type: a.type,
          timestamp: new Date(a.timestamp),
          dealId: a.deal_id
        }
      });
    }

    for (const t of targets as any[]) {
      await tx.target.create({
        data: {
          month: t.month,
          target: t.target
        }
      });
    }
  });

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });