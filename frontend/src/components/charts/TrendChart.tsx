import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { Box, Paper, Typography } from "@mui/material";
import type { TrendData } from "../../types";

interface TrendChartProps {
    data: TrendData[];
}

export default function TrendChart({ data }: TrendChartProps) {
    const svgRef = useRef<SVGSVGElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!svgRef.current || !containerRef.current || data.length === 0) return;

        const margin = { top: 20, right: 30, bottom: 30, left: 40 };
        const width = containerRef.current.clientWidth - margin.left - margin.right;
        const height = 300 - margin.top - margin.bottom;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const g = svg.append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        const x = d3.scaleBand()
            .domain(data.map(d => d.month))
            .range([0, width])
            .padding(0.4);

        const y = d3.scaleLinear()
            .domain([0, d3.max(data, d => Math.max(d.revenue, d.target))! * 1.1])
            .range([height, 0]);

        g.append("g")
            .attr("transform", `translate(0,${height})`)
            .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
            .select(".domain").remove();

        g.append("g")
            .call(d3.axisLeft(y).ticks(5).tickFormat(d => `${Number(d) / 1000}K`).tickSize(-width))
            .call(g => g.select(".domain").remove())
            .call(g => g.selectAll(".tick line").attr("stroke", "#eee"));

        const tooltip = d3.select("body").append("div")
            .attr("class", "d3-tooltip")
            .style("position", "absolute")
            .style("visibility", "hidden")
            .style("background", "rgba(0,0,0,0.8)")
            .style("color", "#fff")
            .style("padding", "8px")
            .style("border-radius", "4px")
            .style("font-size", "12px")
            .style("pointer-events", "none")
            .style("z-index", "1000");

        g.selectAll(".bar")
            .data(data)
            .enter()
            .append("rect")
            .attr("class", "bar")
            .attr("x", d => x(d.month) || 0)
            .attr("y", d => y(d.revenue))
            .attr("width", x.bandwidth())
            .attr("height", d => height - y(d.revenue))
            .attr("fill", "#1976d2")
            .attr("rx", 4)
            .on("mouseover", function (event, d) {
                d3.select(this).attr("fill", "#115293");
                tooltip.style("visibility", "visible")
                    .html(`<strong>${d.month}</strong><br/>Revenue: $${(d.revenue / 1000).toFixed(1)}K`);
            })
            .on("mousemove", function (event) {
                tooltip.style("top", (event.pageY - 10) + "px")
                    .style("left", (event.pageX + 10) + "px");
            })
            .on("mouseout", function () {
                d3.select(this).attr("fill", "#1976d2");
                tooltip.style("visibility", "hidden");
            });

        const line = d3.line<TrendData>()
            .x(d => (x(d.month) || 0) + x.bandwidth() / 2)
            .y(d => y(d.target))
            .curve(d3.curveMonotoneX);

        g.append("path")
            .datum(data)
            .attr("fill", "none")
            .attr("stroke", "#ff9800")
            .attr("stroke-width", 3)
            .attr("d", line);

        g.selectAll(".dot")
            .data(data)
            .enter()
            .append("circle")
            .attr("class", "dot")
            .attr("cx", d => (x(d.month) || 0) + x.bandwidth() / 2)
            .attr("cy", d => y(d.target))
            .attr("r", 5)
            .attr("fill", "#ff9800")
            .attr("stroke", "#fff")
            .attr("stroke-width", 2)
            .on("mouseover", function (event, d) {
                d3.select(this).attr("r", 7);
                tooltip.style("visibility", "visible")
                    .html(`<strong>${d.month} Target</strong><br/>$${(d.target / 1000).toFixed(1)}K`);
            })
            .on("mousemove", function (event) {
                tooltip.style("top", (event.pageY - 10) + "px")
                    .style("left", (event.pageX + 10) + "px");
            })
            .on("mouseout", function () {
                d3.select(this).attr("r", 5);
                tooltip.style("visibility", "hidden");
            });

        return () => {
            tooltip.remove();
        };
    }, [data]);


    return (
        <Paper sx={{ p: 3, height: "100%" }}>
            <Typography variant="h6" gutterBottom>
                Revenue Trend <Typography component="span" variant="body2" color="text.secondary">(Last 6 Months)</Typography>
            </Typography>
            <Box ref={containerRef} sx={{ width: "100%", height: 300 }}>
                <svg ref={svgRef} width="100%" height={300} style={{ overflow: "visible" }} />
            </Box>
        </Paper>
    );
}