import { createTheme } from "@mui/material";
import typography from "./typography";
import components from "./components";
import { darkPalette, lightPalette } from "./palette";

const getTheme = (mode = 'light') => createTheme({
    palette: mode === 'light' ? lightPalette : darkPalette,
    typography,
    components,
    shape: { borderRadius: 8 },
    spacing: 8,
    customShadows: {
        card: '0 4px 20px rgba(0,0,0,0.08)',
        navbar: '0 2px 8px rgba(0,0,0,0.05)',
    },
})

export default getTheme;