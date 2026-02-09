import { Paper, Typography, Box } from "@mui/material";
import type { SummaryData } from "../../types";

interface SummaryBannerProps {
    data: SummaryData;
}

export default function SummaryBanner({ data }: SummaryBannerProps) {
    return (
        <Paper
            elevation={0}
            sx={{
                background: "linear-gradient(90deg, #2b5a9e 0%, #4a7fc1 100%)",
                color: "white",
                p: 3,
                mb: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: 2
            }}
        >
            <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
                <Typography variant="h4" fontWeight="bold">
                    QTD Revenue: ${(data.revenue / 1000000).toFixed(2)}M
                </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                    Target: ${(data.target / 1000000).toFixed(2)}M
                </Typography>

                <Typography
                    variant="h6"
                    sx={{
                        color: data.gapPercent >= 0 ? "#4caf50" : "#ff5252",
                        fontWeight: "bold",
                        bgcolor: "rgba(0,0,0,0.2)",
                        px: 2,
                        py: 0.5,
                        borderRadius: 1
                    }}
                >
                    {data.gapPercent > 0 ? "+" : ""}{data.gapPercent}% to Goal
                </Typography>
            </Box>
        </Paper>
    );
}