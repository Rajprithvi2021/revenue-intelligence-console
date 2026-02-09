export interface SummaryData {
    revenue: number;
    target: number;
    gapPercent: number;
    yoyChange: number;
}

export interface DriverMetric {
    value: number;
    change: number;
    history: number[];
}

export interface DriversData {
    pipeline: DriverMetric;
    winRate: DriverMetric;
    avgDealSize: DriverMetric;
    salesCycle: DriverMetric;
}

export interface RiskFactor {
    id: string;
    icon: string;
    text: string;
}

export interface Recommendation {
    id: string;
    text: string;
}

export interface TrendData {
    month: string;
    revenue: number;
    target: number;
}