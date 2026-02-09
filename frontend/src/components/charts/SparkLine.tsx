import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { Box } from "@mui/material";

interface SparkLineProps {
    data: number[];
    color?: string;
    width?: number;
    height?: number;
}

export default function SparkLine({ data, color = "#2196f3", width = 120, height = 40 }: SparkLineProps) {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current || data.length === 0) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const xScale = d3.scaleLinear()
            .domain([0, data.length - 1])
            .range([0, width]);

        const yScale = d3.scaleLinear()
            .domain([Math.min(...data), Math.max(...data)])
            .range([height, 0]);

        const line = d3.line<number>()
            .x((_, i) => xScale(i))
            .y(d => yScale(d))
            .curve(d3.curveMonotoneX);

        const area = d3.area<number>()
            .x((_, i) => xScale(i))
            .y0(height)
            .y1(d => yScale(d))
            .curve(d3.curveMonotoneX);

        svg.append("path")
            .datum(data)
            .attr("fill", color)
            .attr("grid-area", 0.2)
            .attr("opacity", 0.3)
            .attr("d", area);

        svg.append("path")
            .datum(data)
            .attr("fill", "none")
            .attr("stroke", color)
            .attr("stroke-width", 2)
            .attr("d", line);

    }, [data, color, width, height]);

    return (
        <Box>
            <svg ref={svgRef} width={width} height={height} style={{ overflow: "visible" }} />
        </Box>
    );
}