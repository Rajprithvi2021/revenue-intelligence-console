import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const MOCK_NOW = new Date("2025-03-31T23:59:59.000Z");

export async function getDrivers(segment?: string) {
  const deals = await prisma.deal.findMany({
    where: segment ? { account: { segment } } : undefined
  });

  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(MOCK_NOW);
    d.setMonth(d.getMonth() - i);
    d.setHours(0, 0, 0, 0);
    months.push(new Date(d.getFullYear(), d.getMonth() + 1, 0));
  }


  const currentPipeline = deals
    .filter(d => !["Closed Won", "Closed Lost"].includes(d.stage))
    .reduce((sum, d) => sum + (d.amount ?? 0), 0);

  const pipelineHistory = months.map(date => {
    return deals
      .filter(d => {
        const created = d.createdAt <= date;
        const closedAfter = d.closedAt ? d.closedAt > date : true;
        return created && closedAfter;
      })
      .reduce((sum, d) => sum + (d.amount ?? 0), 0);
  });

  const prevPipeline = pipelineHistory[pipelineHistory.length - 2] || 0;
  const pipelineChange = prevPipeline > 0 ? Math.round(((currentPipeline - prevPipeline) / prevPipeline) * 100) : 0;


  const getWinRate = (startDate: Date, endDate: Date) => {
    const closedInPeriod = deals.filter(d =>
      d.closedAt && d.closedAt >= startDate && d.closedAt <= endDate &&
      ["Closed Won", "Closed Lost"].includes(d.stage)
    );
    const won = closedInPeriod.filter(d => d.stage === "Closed Won");
    return closedInPeriod.length > 0 ? Math.round((won.length / closedInPeriod.length) * 100) : 0;
  };

  const winRateHistory = months.map(date => {
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    return getWinRate(start, date);
  });

  const currentWinRate = getWinRate(new Date(MOCK_NOW.getFullYear(), MOCK_NOW.getMonth(), 1), MOCK_NOW);
  const prevWinRate = winRateHistory[winRateHistory.length - 2] || 0;
  const winRateChange = currentWinRate - prevWinRate;


  const getAvgDealSize = (startDate: Date, endDate: Date) => {
    const wonInPeriod = deals.filter(d =>
      d.stage === "Closed Won" &&
      d.amount !== null &&
      d.closedAt && d.closedAt >= startDate && d.closedAt <= endDate
    );
    return wonInPeriod.length > 0
      ? Math.round(wonInPeriod.reduce((sum, d) => sum + (d.amount ?? 0), 0) / wonInPeriod.length)
      : 0;
  };

  const avgDealSizeHistory = months.map(date => {
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    return getAvgDealSize(start, date);
  });

  const currentAvgDealSize = getAvgDealSize(new Date(MOCK_NOW.getFullYear(), MOCK_NOW.getMonth(), 1), MOCK_NOW);
  const prevAvgDealSize = avgDealSizeHistory[avgDealSizeHistory.length - 2] || 0;
  const avgDealSizeChange = prevAvgDealSize > 0 ? Math.round(((currentAvgDealSize - prevAvgDealSize) / prevAvgDealSize) * 100) : 0;


  const getSalesCycle = (startDate: Date, endDate: Date) => {
    const wonInPeriod = deals.filter(d =>
      d.stage === "Closed Won" &&
      d.closedAt && d.createdAt &&
      d.closedAt >= startDate && d.closedAt <= endDate
    );
    return wonInPeriod.length > 0
      ? Math.round(
        wonInPeriod.reduce((sum, d) => sum + (d.closedAt!.getTime() - d.createdAt.getTime()) / 86400000, 0) / wonInPeriod.length
      )
      : 0;
  };

  const salesCycleHistory = months.map(date => {
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    return getSalesCycle(start, date);
  });

  const currentSalesCycle = getSalesCycle(new Date(MOCK_NOW.getFullYear(), MOCK_NOW.getMonth(), 1), MOCK_NOW);
  const prevSalesCycle = salesCycleHistory[salesCycleHistory.length - 2] || 0;
  const salesCycleChange = currentSalesCycle - prevSalesCycle;

  return {
    pipeline: { value: currentPipeline, change: pipelineChange, history: pipelineHistory },
    winRate: { value: currentWinRate, change: winRateChange, history: winRateHistory },
    avgDealSize: { value: currentAvgDealSize, change: avgDealSizeChange, history: avgDealSizeHistory },
    salesCycle: { value: currentSalesCycle, change: salesCycleChange, history: salesCycleHistory }
  };
}