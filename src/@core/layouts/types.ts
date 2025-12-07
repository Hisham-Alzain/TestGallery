import { ReactNode } from "react";
import { Settings } from "src/@core/context/settingsContext";

export type ContentWidth = "full" | "boxed";

export type ThemeColor = "primary" | "secondary" | "error" | "warning" | "info" | "success";

export type NavLink = {
    path?: string;
    title: string;
    action?: string;
    subject?: string;
    disabled?: boolean;
    badgeContent?: string;
    externalLink?: boolean;
    openInNewTab?: boolean;
    icon?: ReactNode;
    badgeColor?: "default" | "primary" | "secondary" | "success" | "error" | "warning" | "info";
};

export type NavSectionTitle = {
    sectionTitle: string;
    action?: string;
    subject?: string;
};

export type NavGroup = {
    title: string;
    path?: string;
    links: (NavLink | NavGroup)[];
    icon?: ReactNode;
};

export type VerticalNavItemsType = (NavLink | NavGroup | NavSectionTitle)[];

export type LayoutProps = {
    hidden: boolean;
    settings: Settings;
    children: ReactNode;
    verticalNavItems?: VerticalNavItemsType;
    scrollToTop?: (props?: any) => ReactNode;
    saveSettings: (values: Settings) => void;
    footerContent?: (props?: any) => ReactNode;
    verticalAppBarContent?: (props?: any) => ReactNode;
    verticalNavMenuContent?: (props?: any) => ReactNode;
};

export type BlankLayoutProps = {
    children: ReactNode;
};
