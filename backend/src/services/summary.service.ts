import { PrismaClient } from "@prisma/client";

const MOCK_NOW = new Date("2025-03-31T23:59:59.000Z");

const prisma = new PrismaClient();

export async function getSummary(segment?: string) {
  const now = MOCK_NOW;
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentQ = Math.floor(currentMonth / 3);

  const startOfQuarter = new Date(currentYear, currentQ * 3, 1);
  const endOfQuarter = new Date(currentYear, currentQ * 3 + 3, 0);

  const revenueAgg = await prisma.deal.aggregate({
    _sum: { amount: true },
    where: {
      stage: "Closed Won",
      amount: { not: null },
      closedAt: { gte: startOfQuarter, lte: now },
      account: segment ? { segment } : undefined
    }
  });
  const revenue = revenueAgg._sum.amount ?? 0;

  const targets = await prisma.target.findMany();
  const quarterTarget = targets
    .filter(t => {
      const d = new Date(`${t.month}-01`);
      return d >= startOfQuarter && d <= endOfQuarter;
    })
    .reduce((s, t) => s + t.target, 0);

  const startOfLastYearQuarter = new Date(currentYear - 1, currentQ * 3, 1);

  const endOfLastYearQuarter = new Date(currentYear - 1, currentQ * 3 + 3, 0);

  const lastYearRevenueAgg = await prisma.deal.aggregate({
    _sum: { amount: true },
    where: {
      stage: "Closed Won",
      amount: { not: null },
      closedAt: { gte: startOfLastYearQuarter, lte: endOfLastYearQuarter },
      account: segment ? { segment } : undefined
    }
  });
  const lastYearRevenue = lastYearRevenueAgg._sum.amount ?? 0;

  const yoyChange = lastYearRevenue > 0
    ? Math.round(((revenue - lastYearRevenue) / lastYearRevenue) * 100)
    : 0;

  return {
    revenue,
    target: quarterTarget,
    gapPercent: quarterTarget > 0 ? Math.round(((revenue - quarterTarget) / quarterTarget) * 100) : 0,
    yoyChange
  };
}