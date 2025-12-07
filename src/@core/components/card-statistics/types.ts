import { ReactNode } from "react";

export type CardStatsVerticalProps = {
    title: string;
    stats: ReactNode;
    icon: ReactNode;
    subtitle?: string;
    color?: string;
    trendNumber?: string;
    trend?: "positive" | "negative";
};
