import { Card, Typography, Box, Grid2 as Grid } from "@mui/material";
import type { DriversData } from "../../types";
import SparkLine from "../charts/SparkLine";

interface DriversGridProps {
    data: DriversData;
}

export default function DriversGrid({ data }: DriversGridProps) {
    const drivers = [
        { label: "Pipeline Value", key: "pipeline", prefix: "$", suffix: "M", format: (v: number) => (v / 1000000).toFixed(1) },
        { label: "Win Rate", key: "winRate", prefix: "", suffix: "%", format: (v: number) => v.toString() },
        { label: "Avg Deal Size", key: "avgDealSize", prefix: "$", suffix: "K", format: (v: number) => (v / 1000).toFixed(1) },
        { label: "Sales Cycle", key: "salesCycle", prefix: "", suffix: " Days", format: (v: number) => v.toString() }
    ];

    return (
        <Card sx={{ p: 2, height: "100%" }}>
            <Typography variant="h6" gutterBottom>Revenue Drivers</Typography>
            <Grid container spacing={2}>
                {drivers.map((d) => {
                    const metric = data[d.key];
                    const isPositive = metric.change >= 0;
                    return (
                        <Grid size={12} key={d.key}>
                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                                    <Typography variant="subtitle1" color="text.secondary">{d.label}</Typography>
                                    <Box sx={{ textAlign: "right" }}>
                                        <Typography variant="h6" fontWeight="bold">
                                            {d.prefix}{d.format(metric.value)}{d.suffix}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ color: isPositive ? "success.main" : "error.main", fontWeight: "bold" }}
                                        >
                                            {isPositive ? "+" : ""}{metric.change}%
                                        </Typography>
                                    </Box>
                                </Box>
                                <SparkLine data={metric.history} color={d.label === "Sales Cycle" ? "#ff9800" : "#2196f3"} />
                            </Box>
                        </Grid>
                    );
                })}
            </Grid>
        </Card>
    );
}