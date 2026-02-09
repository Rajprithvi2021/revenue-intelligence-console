import { useEffect, useState } from "react";
import { Box, Grid2 as Grid, CircularProgress, Typography } from "@mui/material";
import Header from "../components/layout/Header";
import SummaryBanner from "../components/dashboard/SummaryBanner";
import DriversGrid from "../components/dashboard/DriversGrid";
import RiskList from "../components/dashboard/RiskList";
import ActionList from "../components/dashboard/ActionList";
import TrendChart from "../components/charts/TrendChart";
import type { SummaryData, DriversData, RiskFactor, Recommendation, TrendData } from "../types";

import SegmentFilter from "../components/dashboard/SegmentFilter";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [segment, setSegment] = useState("");
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [drivers, setDrivers] = useState<DriversData | null>(null);
  const [risks, setRisks] = useState<RiskFactor[]>([]);
  const [actions, setActions] = useState<Recommendation[]>([]);
  const [trend, setTrend] = useState<TrendData[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const query = segment ? `?segment=${segment}` : "";
        const endpoints = [
          `/api/summary${query}`,
          `/api/drivers${query}`,
          `/api/risk-factors${query}`,
          `/api/recommendations${query}`,
          `/api/revenue-trend${query}`
        ];

        console.log("Fetching endpoints:", endpoints);

        const responses = await Promise.all(endpoints.map(url => fetch(url)));

        const data = await Promise.all(responses.map(async (res) => {
          if (!res.ok) {
            throw new Error(`Fetch failed for ${res.url}: ${res.status} ${res.statusText}`);
          }
          const text = await res.text();
          try {
            return JSON.parse(text);
          } catch (e) {
            console.error(`Failed to parse JSON for ${res.url}:`, text.slice(0, 100));
            throw new Error(`Invalid JSON response from ${res.url}`);
          }
        }));

        setSummary(data[0] as SummaryData);
        setDrivers(data[1] as DriversData);
        setRisks(data[2] as RiskFactor[]);
        setActions(data[3] as Recommendation[]);
        setTrend(data[4] as TrendData[]);

      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [segment]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{
        background: "linear-gradient(90deg, #2b5a9e 0%, #1e4a7f 100%)",
        color: "white",
        py: 1.5,
        px: 3,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #4a9eff 0%, #1976d2 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: "1.2rem"
          }}>
            S
          </Box>
          <Typography variant="h6" fontWeight="bold">SkyGeni</Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <SegmentFilter value={segment} onChange={setSegment} />
        </Box>
      </Box>
      <Box sx={{ mt: 4, mb: 4, px: 3 }}>
        {summary && <SummaryBanner data={summary} />}

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            {drivers && <DriversGrid data={drivers} />}
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <RiskList data={risks} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <ActionList data={actions} />
          </Grid>

          <Grid size={12}>
            <TrendChart data={trend} />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}