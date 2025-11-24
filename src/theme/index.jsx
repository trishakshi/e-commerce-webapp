import { createContext, useMemo, useState } from "react"
import { CssBaseline, ThemeProvider } from "@mui/material";
import getTheme from "./theme";

export const ColorModeContext = createContext({ toggleColorMode: () => { } })

export default function CustomThemeProvider({ children }) {
    const [mode, setMode] = useState('light');

    const colorMode = useMemo(
        () => ({
            toggleColorMode: () => setMode((prev) => (prev === 'light' ? 'dark' : 'light')),
            setLight: () => setMode('light'),
            setDark: () => setMode('dark'),
        }),
        []
    )

    const theme = useMemo(() => getTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={colorMode}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    )
}