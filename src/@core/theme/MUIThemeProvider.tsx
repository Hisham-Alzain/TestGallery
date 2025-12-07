import { ReactNode } from "react";

import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import { ThemeProvider, createTheme, responsiveFontSizes } from "@mui/material/styles";

import { Settings } from "src/@core/context/settingsContext";

import themeConfig from "@/configs/dashboardTemplateConfig";

import overrides from "./overrides";
import typography from "./typography";

import muiThemeOptions from "./mui-theme-options";

import GlobalStyling from "./global-styles";

interface Props {
    settings: Settings;
    children: ReactNode;
}

import { arSD } from "@mui/x-data-grid";

const MUIThemeProvider = (props: Props) => {
    const { settings, children } = props;

    const coreThemeConfig = muiThemeOptions(settings);

    let theme = createTheme(coreThemeConfig, arSD);
    theme = createTheme(theme, {
        components: { ...overrides(theme) },
        typography: { ...typography(theme) }
    });

    if (themeConfig.responsiveFontSizes) {
        theme = responsiveFontSizes(theme);
    }

    theme.direction = "rtl";

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <GlobalStyles styles={() => GlobalStyling(theme) as any} />
            {children}
        </ThemeProvider>
    );
};

export default MUIThemeProvider;
