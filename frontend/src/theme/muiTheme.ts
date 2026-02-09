import { createTheme } from "@mui/material/styles";

export const muiTheme = createTheme({
  palette: {
    primary: {
      main: "#0B3C5D",
    },
    secondary: {
      main: "#328CC1",
    },
    background: {
      default: "#F5F7FA",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial, sans-serif",
    h6: {
      fontWeight: 600,
    },
  },
});