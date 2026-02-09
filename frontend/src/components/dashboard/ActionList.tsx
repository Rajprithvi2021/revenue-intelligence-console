import { Card, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import type { Recommendation } from "../../types";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

interface ActionListProps {
    data: Recommendation[];
}

export default function ActionList({ data }: ActionListProps) {
    return (
        <Card sx={{ p: 2, height: "100%" }}>
            <Typography variant="h6" gutterBottom>Recommended Actions</Typography>
            <List>
                {data.map((item) => (
                    <ListItem key={item.id} disableGutters>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            <CheckCircleIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={item.text} primaryTypographyProps={{ variant: "body2", fontWeight: 500 }} />
                    </ListItem>
                ))}
            </List>
        </Card>
    );
}