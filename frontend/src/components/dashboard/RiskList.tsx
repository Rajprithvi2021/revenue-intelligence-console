import { Card, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import type { RiskFactor } from "../../types";
import WarningIcon from "@mui/icons-material/Warning";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import BlockIcon from "@mui/icons-material/Block";

interface RiskListProps {
    data: RiskFactor[];
}

export default function RiskList({ data }: RiskListProps) {
    const getIcon = (iconName: string) => {
        switch (iconName) {
            case "warning": return <WarningIcon color="warning" />;
            case "person_alert": return <PersonOffIcon color="error" />;
            case "block": return <BlockIcon color="error" />;
            default: return <WarningIcon />;
        }
    };

    return (
        <Card sx={{ p: 2, height: "100%" }}>
            <Typography variant="h6" gutterBottom>Top Risk Factors</Typography>
            <List>
                {data.map((item) => (
                    <ListItem key={item.id} disableGutters>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            {getIcon(item.icon)}
                        </ListItemIcon>
                        <ListItemText primary={item.text} primaryTypographyProps={{ variant: "body2", fontWeight: 500 }} />
                    </ListItem>
                ))}
            </List>
        </Card>
    );
}