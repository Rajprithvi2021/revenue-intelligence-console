import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const MOCK_NOW = new Date("2025-03-31T23:59:59.000Z");

export async function getRiskFactors(segment?: string) {
  const since = new Date(MOCK_NOW);
  since.setDate(since.getDate() - 30);

  const staleDealsCount = await prisma.deal.count({
    where: {
      stage: { notIn: ["Closed Won", "Closed Lost"] },
      createdAt: { lt: since },
      account: {
        segment: segment || "Enterprise"
      }
    }
  });

  const reps = await prisma.rep.findMany({
    include: { deals: true }
  });

  let worstRep = { name: "", winRate: 100 };

  for (const rep of reps) {
    const closed = rep.deals.filter(d => ["Closed Won", "Closed Lost"].includes(d.stage));
    if (closed.length < 5) continue;

    const won = closed.filter(d => d.stage === "Closed Won");
    const winRate = Math.round((won.length / closed.length) * 100);

    if (winRate < worstRep.winRate) {
      worstRep = { name: rep.name, winRate };
    }
  }

  const lowActivityAccounts = await prisma.account.count({
    where: {
      segment: segment ? segment : undefined,
      deals: {
        every: {
          activities: {
            none: { timestamp: { gte: since } }
          }
        }
      }
    }
  });

  return [
    {
      id: "risk-1",
      icon: "warning",
      text: `${staleDealsCount} ${segment || "Enterprise"} deals stuck over 30 days`
    },
    {
      id: "risk-2",
      icon: "person_alert",
      text: `Rep ${worstRep.name} - Win Rate: ${worstRep.winRate}%`
    },
    {
      id: "risk-3",
      icon: "block",
      text: `${lowActivityAccounts} Accounts with no recent activity`
    }
  ];
}