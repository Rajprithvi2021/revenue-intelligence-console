import { Router } from "express";
import { getSummary } from "../services/summary.service";
import { getDrivers } from "../services/drivers.service";
import { getRiskFactors } from "../services/risk.service";
import { getRecommendations } from "../services/recommendation.service";
import { getRevenueTrend } from "../services/trend.service";

const router = Router();

router.get("/summary", async (req, res) => {
    const segment = req.query.segment as string | undefined;
    res.json(await getSummary(segment));
});

router.get("/drivers", async (req, res) => {
    const segment = req.query.segment as string | undefined;
    res.json(await getDrivers(segment));
});

router.get("/risk-factors", async (req, res) => {
    const segment = req.query.segment as string | undefined;
    res.json(await getRiskFactors(segment));
});

router.get("/recommendations", async (req, res) => {
    res.json(await getRecommendations());
});

router.get("/revenue-trend", async (req, res) => {
    const segment = req.query.segment as string | undefined;
    res.json(await getRevenueTrend(segment));
});

export default router;