import { PrismaClient } from "@prisma/client";
import dayjs from "dayjs";

const prisma = new PrismaClient();

const MOCK_NOW = new Date("2025-03-31T23:59:59.000Z");

export async function getRevenueTrend(segment?: string) {
    const months = [];
    for (let i = 5; i >= 0; i--) {
        const d = dayjs(MOCK_NOW).subtract(i, "month");
        months.push(d);
    }

    const trends = await Promise.all(
        months.map(async (date) => {
            const startOfMonth = date.startOf("month").toDate();
            const endOfMonth = date.endOf("month").toDate();
            const monthKey = date.format("YYYY-MM");

            const revenueAgg = await prisma.deal.aggregate({
                _sum: { amount: true },
                where: {
                    stage: "Closed Won",
                    amount: { not: null },
                    closedAt: { gte: startOfMonth, lte: endOfMonth },
                    account: segment ? { segment } : undefined
                }
            });
            const revenue = revenueAgg._sum.amount ?? 0;

            const targetRecord = await prisma.target.findUnique({
                where: { month: monthKey }
            });
            const target = targetRecord ? targetRecord.target : 0;

            return {
                month: date.format("MMM"),
                revenue,
                target
            };
        })
    );

    return trends;
}