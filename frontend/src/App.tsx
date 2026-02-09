import { CssBaseline, ThemeProvider } from "@mui/material";
import { muiTheme } from "./theme/muiTheme";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Dashboard />
    </ThemeProvider>
  );
}