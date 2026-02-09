import { FormControl, Select, MenuItem } from "@mui/material";

interface SegmentFilterProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SegmentFilter({ value, onChange }: SegmentFilterProps) {
    const handleChange = (event: any) => {
        onChange(event.target.value);
    };

    return (
        <FormControl size="small" sx={{ minWidth: 150, bgcolor: "white", borderRadius: 1 }}>
            <Select
                value={value}
                onChange={handleChange}
                displayEmpty
                sx={{ height: 40 }}
            >
                <MenuItem value="">All Segments</MenuItem>
                <MenuItem value="Enterprise">Enterprise</MenuItem>
                <MenuItem value="Mid-Market">Mid-Market</MenuItem>
                <MenuItem value="SMB">SMB</MenuItem>
            </Select>
        </FormControl>
    );
}